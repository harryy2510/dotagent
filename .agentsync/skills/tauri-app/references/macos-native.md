# macOS native code for Tauri 2

Working code for the fixes in `SKILL.md`. Window labels and names are examples; match the app's.
Pin the crates to the versions already in `Cargo.lock` through Tauri and add them only with the
user's approval.

## Full-screen close

```toml
# The main window leaves full screen before it hides, so closing it never leaves a black Space.
[target.'cfg(target_os = "macos")'.dependencies]
block2 = "=0.6.2" # the version in Cargo.lock
objc2 = "=0.6.5"  # the version in Cargo.lock
```

```rust
/// Hides the main window, leaving full screen first so its Space closes with it.
fn hide_main_window(window: &tauri::Window) {
    #[cfg(target_os = "macos")]
    if window.is_fullscreen().unwrap_or(false) {
        full_screen::hide_once_exited(window);
        return;
    }
    let _ = window.hide();
}

#[cfg(target_os = "macos")]
mod full_screen {
    use block2::RcBlock;
    use objc2::rc::Retained;
    use objc2::runtime::AnyObject;
    use objc2::{class, msg_send};
    use std::cell::RefCell;
    use std::ptr::NonNull;

    thread_local! {
        /// Waiting for the main window to leave full screen, to hide it then.
        static WAITING: RefCell<Option<Retained<AnyObject>>> = const { RefCell::new(None) };
    }

    fn center() -> Retained<AnyObject> {
        unsafe { msg_send![class!(NSNotificationCenter), defaultCenter] }
    }

    /// Stops waiting, so a window opened again during the transition stays shown.
    pub fn cancel() {
        if let Some(observer) = WAITING.with(|waiting| waiting.borrow_mut().take()) {
            let _: () = unsafe { msg_send![&*center(), removeObserver: &*observer] };
        }
    }

    /// Leaves full screen, then hides the window once macOS reports the transition ended: hiding
    /// during it leaves the window's Space black, or AppKit shows the window again as it finishes.
    pub fn hide_once_exited(window: &tauri::Window) {
        let Ok(ns_window) = window.ns_window() else {
            let _ = window.hide();
            return;
        };
        cancel();
        let hidden = window.clone();
        let block = RcBlock::new(move |_note: NonNull<AnyObject>| {
            cancel();
            // Queued, so AppKit finishes the transition before the window is ordered out.
            let window = hidden.clone();
            let _ = hidden.run_on_main_thread(move || {
                let _ = window.hide();
            });
        });
        let observer: Retained<AnyObject> = unsafe {
            let name: Retained<AnyObject> = msg_send![
                class!(NSString),
                stringWithUTF8String: c"NSWindowDidExitFullScreenNotification".as_ptr()
            ];
            // A nil queue delivers on the posting thread, which is the main thread here.
            msg_send![
                &*center(),
                addObserverForName: &*name,
                object: ns_window.cast::<AnyObject>(),
                queue: None::<&AnyObject>,
                usingBlock: &*block
            ]
        };
        WAITING.with(|waiting| *waiting.borrow_mut() = Some(observer));
        let _ = window.set_fullscreen(false);
    }
}

fn show_main_window(app: &tauri::AppHandle) {
    #[cfg(target_os = "macos")]
    full_screen::cancel();
    if let Some(window) = app.get_webview_window("main") {
        let _ = window.unminimize();
        let _ = window.show();
        let _ = window.set_focus();
    }
}
```

Wiring:

```rust
.on_window_event(|window, event| match event {
    WindowEvent::CloseRequested { api, .. } if window.label() == "main" => {
        api.prevent_close();
        hide_main_window(window);
    }
    _ => {}
})
// ...
app.run(|app, event| {
    #[cfg(target_os = "macos")]
    if let RunEvent::Reopen { .. } = event {
        show_main_window(app);
    }
});
```

## Popover panel

```toml
[target.'cfg(target_os = "macos")'.dependencies]
tauri-nspanel = "=2.1.1" # works with tauri 2.12
```

```rust
// In run(): the panel plugin is macOS only.
let builder = tauri::Builder::default()
    .plugin(tauri_plugin_single_instance::init(|_, _, _| {}));
#[cfg(target_os = "macos")]
let builder = builder.plugin(tauri_nspanel::init());

// In setup(), after the tray is built:
popover::prepare(&app.get_webview_window("popover").expect("popover window"))?;
```

```rust
/// On macOS the popover is a non-activating panel that joins every Space, full-screen ones
/// included. A normal window activates the app, and macOS then switches back to the desktop.
#[cfg(target_os = "macos")]
mod popover {
    use tauri::{AppHandle, WebviewWindow};
    use tauri_nspanel::{
        panel::NSWindowStyleMask, tauri_panel, CollectionBehavior, ManagerExt, PanelLevel,
        WebviewWindowExt,
    };

    const LABEL: &str = "popover";

    tauri_panel! {
        panel!(PopoverPanel {
            config: {
                can_become_key_window: true,
                is_floating_panel: true
            }
        })
    }

    pub fn prepare(window: &WebviewWindow) -> tauri::Result<()> {
        let panel = window.to_panel::<PopoverPanel>()?;
        panel.set_level(PanelLevel::Status.value());
        panel.set_collection_behavior(
            CollectionBehavior::new()
                .can_join_all_spaces()
                .full_screen_auxiliary()
                .stationary()
                .ignores_cycle()
                .value(),
        );
        if let Err(error) = panel.add_style_mask(NSWindowStyleMask::NonactivatingPanel) {
            log::warn!("Popover stays an activating panel: {error}");
        }
        Ok(())
    }

    pub fn is_visible(app: &AppHandle) -> bool {
        app.get_webview_panel(LABEL).is_ok_and(|panel| panel.is_visible())
    }

    pub fn show(app: &AppHandle) {
        if let Ok(panel) = app.get_webview_panel(LABEL) {
            panel.show_and_make_key();
        }
    }

    pub fn hide(app: &AppHandle) {
        if let Ok(panel) = app.get_webview_panel(LABEL) {
            panel.hide();
        }
    }
}

#[cfg(not(target_os = "macos"))]
mod popover {
    use tauri::{AppHandle, Manager, WebviewWindow};

    const LABEL: &str = "popover";

    pub fn prepare(_window: &WebviewWindow) -> tauri::Result<()> {
        Ok(())
    }

    pub fn is_visible(app: &AppHandle) -> bool {
        app.get_webview_window(LABEL)
            .is_some_and(|window| window.is_visible().unwrap_or(false))
    }

    pub fn show(app: &AppHandle) {
        if let Some(window) = app.get_webview_window(LABEL) {
            let _ = window.show();
            let _ = window.set_focus();
        }
    }

    pub fn hide(app: &AppHandle) {
        if let Some(window) = app.get_webview_window(LABEL) {
            let _ = window.hide();
        }
    }
}
```

`WindowEvent::Focused(false)` still reaches the converted window, so hide-on-blur keeps working.

## Placement below the tray icon

```rust
use std::sync::Mutex;
use tauri::{PhysicalPosition, Rect, WebviewWindow};
use tauri_plugin_positioner::{Position, WindowExt};

const GAP: f64 = 4.0;
const GUTTER: f64 = 8.0;

/// The tray icon's latest rect, reported with its mouse events.
static TRAY_RECT: Mutex<Option<Rect>> = Mutex::new(None);

// In on_tray_icon_event:
// tauri_plugin_positioner::on_tray_event(tray.app_handle(), &event);
// if let TrayIconEvent::Click { rect, .. } | TrayIconEvent::Enter { rect, .. }
//     | TrayIconEvent::Move { rect, .. } | TrayIconEvent::Leave { rect, .. } = &event
// {
//     *TRAY_RECT.lock().unwrap_or_else(|p| p.into_inner()) = Some(*rect);
// }

fn place(window: &WebviewWindow) {
    let rect = *TRAY_RECT.lock().unwrap_or_else(|p| p.into_inner());
    let placed = if cfg!(target_os = "macos") {
        match rect {
            Some(rect) => below_tray(window, rect),
            None => Err(tauri::Error::WindowNotFound),
        }
    } else if cfg!(target_os = "windows") {
        window.move_window_constrained(Position::TrayCenter)
    } else {
        window.move_window(Position::TopRight)
    };
    if placed.is_err() {
        let _ = window.move_window(Position::TopRight);
    }
}

/// Centers the popover a few points under the menu bar icon, kept inside the screen. The
/// positioner's `TrayBottomCenter` reads the icon's top edge as its bottom on macOS.
fn below_tray(window: &WebviewWindow, tray: Rect) -> tauri::Result<()> {
    let scale = window.scale_factor()?;
    let icon = tray.position.to_physical::<f64>(scale);
    let icon_size = tray.size.to_physical::<f64>(scale);
    let size = window.outer_size()?;
    let center_x = icon.x + icon_size.width / 2.0;
    let mut x = center_x - f64::from(size.width) / 2.0;
    let mut y = icon.y + icon_size.height + GAP * scale;
    if let Some(monitor) = window.monitor_from_point(center_x, icon.y + icon_size.height / 2.0)? {
        let work = monitor.work_area();
        let gutter = GUTTER * scale;
        let left = f64::from(work.position.x) + gutter;
        let right = f64::from(work.position.x) + f64::from(work.size.width)
            - f64::from(size.width)
            - gutter;
        x = x.clamp(left, right.max(left));
        y = y.max(f64::from(work.position.y));
    }
    window.set_position(PhysicalPosition::new(x.round() as i32, y.round() as i32))
}
```

## Toggle without the blur race

```rust
use std::sync::atomic::{AtomicU64, Ordering};
use std::time::{SystemTime, UNIX_EPOCH};

static LAST_HIDDEN_AT_MS: AtomicU64 = AtomicU64::new(0);

fn now_ms() -> u64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| u64::try_from(d.as_millis()).unwrap_or(u64::MAX))
        .unwrap_or_default()
}

/// Called from the blur handler and every other hide.
fn hide(app: &tauri::AppHandle) {
    LAST_HIDDEN_AT_MS.store(now_ms(), Ordering::Relaxed);
    popover::hide(app);
}

/// The tray click that blurred the popover arrives after the blur; it must not reopen it.
fn toggle(app: &tauri::AppHandle) {
    if now_ms().saturating_sub(LAST_HIDDEN_AT_MS.load(Ordering::Relaxed)) < 250 {
        return;
    }
    if popover::is_visible(app) {
        hide(app);
    } else {
        // place(&window) first, then:
        popover::show(app);
    }
}
```
