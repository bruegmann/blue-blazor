import { onEnhancedLoad, PageScript } from "./PageScript"

export * from "@awesome.me/webawesome/dist/components/qr-code/qr-code.js"
export * from "@awesome.me/webawesome/dist/components/tooltip/tooltip.js"
export * from "@awesome.me/webawesome/dist/components/color-picker/color-picker.js"
export * from "@spectrum-web-components/split-view/sp-split-view.js"
export * from "blue-web/dist/js/odometer.js"
export * from "blue-web/dist/js/select-list.js"
export * from "blue-web/dist/js/layout.js"
export * from "blue-web/dist/js/quick-look.js"

import "../node_modules/bootstrap/js/dist/tab.js"
import { BlSelectEvent } from "blue-web/dist/js/select-list.js"

interface Blazor {
    registerCustomEventType: (
        name: string,
        options: CustomEventTypeOptions
    ) => void

    theme: {
        isSystemDark(): boolean
        isDarkMode(): boolean
    }
    addEventListener: (name: string, callback: (event: any) => void) => void
}

interface CustomEventTypeOptions {
    browserEventName: string
    createEventArgs: (event: any) => any
}

interface WAEventType {
    target: any
    detail: any
    _readOnly: any
    type: string
}

var beforeStartCalled = false
var afterStartedCalled = false

export function afterWebStarted(blazor: any) {
    if (!afterStartedCalled) {
        afterStarted(blazor, "web")
    }
}

export function beforeWebStart(options: any) {
    if (!beforeStartCalled) {
        beforeStart(options)
    }
}

export function beforeWebAssemblyStart(options: any) {
    if (!beforeStartCalled) {
        beforeStart(options)
    }
}

export function afterWebAssemblyStarted(blazor: any) {
    if (!afterStartedCalled) {
        afterStarted(blazor, "wasm")
    }
}

export function beforeServerStart(options: any) {
    if (!beforeStartCalled) {
        beforeStart(options)
    }
}

export function afterServerStarted(blazor: any) {
    if (!afterStartedCalled) {
        afterStarted(blazor, "server")
    }
}

export function afterStarted(blazor: Blazor, mode: string) {
    if (typeof blazor.addEventListener === "function" && mode === "web") {
        customElements.define("page-script", PageScript)
        blazor.addEventListener("enhancedload", onEnhancedLoad)
    }

    blazor.registerCustomEventType("washow", {
        browserEventName: "wa-show",
        createEventArgs: () => {
            return null
        }
    })

    blazor.registerCustomEventType("wahide", {
        browserEventName: "wa-hide",
        createEventArgs: () => {
            return null
        }
    })

    blazor.registerCustomEventType("blselect", {
        browserEventName: "bl-select",
        createEventArgs: ({ index, item }: BlSelectEvent) => {
            return {
                index,
                value: item.dataset.value || item.innerText || "",
                description: item.dataset.description || null
            }
        }
    })

    blazor.registerCustomEventType("popovertoggle", {
        browserEventName: "toggle",
        createEventArgs: ({ newState }: ToggleEvent) => {
            return {
                newState: newState === "open" ? 1 : 0
            }
        }
    })

    afterStartedCalled = true
}

export function beforeStart(options: any) {
    //   customElements.define("fluent-design-theme", DesignTheme);
    //   customElements.define("split-panels", SplitPanels);
    beforeStartCalled = true
}


/**
 * Resolves when the callback has run and the DOM is updated, without waiting for the animation.
 * Rejects only if the callback fails.
 */
async function startViewTransition(dotNetHelper: any, methodName: string) {
    const callback = (): Promise<void> => dotNetHelper.invokeMethodAsync(methodName)

    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        await callback()
        return
    }

    const transition = document.startViewTransition(callback)

    // These reject when the browser skips the animation, e.g. because of a duplicate name, a hidden document
    // or a newer transition. The callback still runs, so there is nothing to handle.
    transition.ready.catch(() => {})
    transition.finished.catch(() => {})

    await transition.updateCallbackDone
}

declare global {
    interface Window {
        blueBlazor: any
    }
}

window.blueBlazor = window.blueBlazor || {}
window.blueBlazor.startViewTransition = startViewTransition