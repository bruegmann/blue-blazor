# Blue Blazor

Blue Blazor is an adaptation of [Blue Web](https://bruegmann.github.io/blue-web) for Blazor.

## Getting started

### Create project

Use one of the official Blazor project templates like **Blazor Web App** or **Blazor Server App (Empty)** to create a new project using Visual Studio or CLI. Make sure, no sample content will be added.

### Installation

```
dotnet add package BlueBlazor
```

[![Nuget](https://img.shields.io/nuget/v/BlueBlazor)](https://www.nuget.org/packages/BlueBlazor/)

### Import

To make use of Blue Blazor, add the following to your `_Imports.razor` file:

```razor
@using BlueBlazor.Components
@using BlueBlazor.Shared
```

### Register services

To use Blue Blazor components, you need to register the required services. Add the following lines to your `Program.cs` file:

```csharp
builder.Services.AddBlueBlazor();
```

### Remove `ReconnectModal` component from your project (.NET 10)

Your project probably has a `ReconnectModal` component coming from the Blazor project template.
Remove it, because Blue Blazor already has a component with the same name and with the same functionality.

### Stylesheets

Embed [Blue Web](https://bruegmann.github.io/blue-web) styling and the [Inter font](https://bruegmann.github.io/blue-web/v1/typography) by adding the following lines to the head of your HTML:

```html
<link rel="stylesheet" href="_content/BlueBlazor/blue-web/style.min.css" />
<link rel="stylesheet" href="_content/BlueBlazor/inter/web/inter.css" />
```

In .NET 9 or higher you can do it like this:

```razor
<link rel="stylesheet" href="@Assets["_content/BlueBlazor/blue-web/style.min.css"]" />
<link rel="stylesheet" href="@Assets["_content/BlueBlazor/inter/web/inter.css"]" />
```

### Dynamic color mode

To support dynamic color modes (light/dark) using JavaScript you need to add the following script:

```razor
<script src="_content/BlueBlazor/blue-web/js/color-mode.js" type="module"></script>
```

In .NET 9 or higher you can do it like this:

```razor
<script src="@Assets["_content/BlueBlazor/blue-web/js/color-mode.js"]" type="module"></script>
```

### Add layout

Put this to your `MainLayout.razor` file:

```razor
<Layout>
    <SideContent>
        <MenuItem Label="Home" Href="">
            <Icon>🏠</Icon>
        </MenuItem>
    </SideContent>
    <PageContent>@Body</PageContent>
</Layout>
```

### Add page

Your project probably already has at least one page component. Change its content to this:

```razor
@page "/"

<div class="container">
    <h1>Hello, world!</h1>
</div>

```

### Next steps

You now have a very basic app with Blue Blazor. To learn more, check out the [component docs](https://bruegmann.github.io/blue-blazor/).

## Theming

You can use the [Theme Generator on Blue Web](https://bruegmann.github.io/blue-web) to create custom themes. Then add the exported CSS to your project.
It needs to be embedded after the Blue Blazor stylesheet:

```html
<link rel="stylesheet" href="_content/BlueBlazor/blue-web/style.min.css" />
<link rel="stylesheet" href="css/your-theme.css" />
```

To support dark mode, you should create a separated theme. You can then use media queries to switch between the themes:

```html
<link rel="stylesheet" href="_content/BlueBlazor/blue-web/style.min.css" />
<link
  rel="stylesheet"
  href="css/your-light-theme.css"
  media="(prefers-color-scheme: light)"
/>
<link
  rel="stylesheet"
  href="css/your-dark-theme.css"
  media="(prefers-color-scheme: dark)"
/>
```

## Use JavaScript from Blue Web

Blue Blazor comes with the whole output folder of [Blue Web](https://bruegmann.github.io/blue-web) in it's `wwwroot` folder.
That means, you can use all of [Blue Web's JavaScript functions](https://bruegmann.github.io/blue-web/v1/js).

### Example 1: Progress

```razor
@inject IJSRuntime JSRuntime

<script src="_content/BlueBlazor/blue-web/js/progress.bundle.js"></script>

<Button Label="Load data" OnClick="loadData" />

@code {
    async Task loadData()
    {
        await JSRuntime.InvokeVoidAsync("window.blueWeb.progress.start");

        // do something to load data

        JSRuntime.InvokeVoidAsync("window.blueWeb.progress.stop");
    }
}
```

### Example 2: Dialog

```razor
@inject IJSRuntime JSRuntime

<script src="_content/BlueBlazor/blue-web/js/dialog.bundle.js"></script>

<Button Label="Delete" OnClick="delete" />

@code {
    async Task delete()
    {
        bool confirmed = await JSRuntime.InvokeAsync<bool>("blueWeb.dialog.verify", "Are you sure?");

        if (confirmed)
        {
            // do something to delete
        }
    }
}
```

## Breaking changes

### From v8 to v9

`InlineEdit` no longer has its own `view-transition-name` by default. During a view transition, it now moves and fades together with its surroundings. To let fields move individually again, add the class `inline-edit-view-transition` to the `InlineEdit` or to any element around it:

```diff
- <div>
+ <div class="inline-edit-view-transition">
      <InlineEdit ... />
      <InlineEdit ... />
  </div>
```

`ViewTransitionService.Run`:

- Completes after the callback has run and the DOM is updated. Before, it completed right after the transition was requested. It still doesn't wait for the animation.
- Passes exceptions of the callback on to the caller. Before, they were lost. If you `await` the call, make sure to handle them. If you discard the task (`_ = Run(...)`), you still won't notice them.
- Runs the callback without a transition if the user prefers reduced motion.
- `InvokeCallback` was removed. It was only used internally.

### From v7 to v8

Dropped support for .NET 8 and .NET 9. Added .NET 11 as target framework.

### From v6 to v7

Component `Legend` was removed. Use the new property `Legend` (string) or `LegendContent` (RenderFragment) of `FieldSet` instead.

### From v5 to v6

`BlueBlazor.Services.Options.DevExpressSupport` was removed. It isn't necessary anymore.

### From v4 to v5

These rarely used components were removed:

- `Body`
- `Header`
- `SidebarToggler`

You no longer have to manually embed JavaScript files by Blue Blazor.

```diff
- <script src="_content/BlueBlazor/js/qrCodeGen.bundle.js"></script>
- <script src="_content/BlueBlazor/js/totpInput.bundle.js"></script>
- <script src="_content/BlueBlazor/js/all.bundle.js"></script>
```

Menu Item changes:

* Removed Props
  * DropdownContent - Use `Collapse` or combination with `Popover`
  * IconClass
  * LabelClass
  * Draggable - You can still add `draggable` attribute, but the styling has been removed.
  * HideDraggableIcon
  * HideChevronIcon
  * ShowDropdown
  * ShdowDropdownChanged
  * SupportOutside
  * OutsideIgnoreClasses
* Renamed Props
  * IconForActive -> IconForCurrent
  * IsActive -> Current
  * Highlighted -> Active

### From v3 to v4

Dialogs (Modal and Offcanvas) now use the new `DialogService` to open dialogs. Also these components were removed:

- `Modal`
- `Offcanvas`

Instead, you can use the `DialogService` to open dialogs. With `<DialogProvider />` you define the place where the dialogs will be rendered.

To open a dialog, you can use the new `DialogOpener` component together with `ModalDialog` or `OffcanvasDialog`:

```diff
- <Modal TitleText="Modal Title">
-     <ToggleContent><Button Label="Show Modal" /></ToggleContent>
-     <BodyContent>
-         <p>Modal body content</p>
-     </BodyContent>
- </Modal>
+ <DialogOpener>
+     <ToggleContent><Button Label="Show Modal" /></ToggleContent>
+     <DialogContent>
+         <ModalDialog TitleText="Modal Title">
+             <BodyContent>
+                 <p>Modal body content</p>
+             </BodyContent>
+         </ModalDialog>
+     </DialogContent>
+ </DialogOpener>
```

For more information, check out the Getting Started section above and the doc pages for `DialogProvider` and `DialogOpener`.

### From v2 to v3

Component `Text` has been renamed to `TextInput` to avoid conflicts with `<text></text>` and for a more fitting name. Also the default styling for the label has changed. You can the look back by using the `SmallLabel` attribute.

### From v1 to v2

The way to embed Blue Web CSS has changed. You now need to change the following line to the head of your HTML:

```diff
- <link rel="stylesheet" href="_content/BlueBlazor/css/blue-web.min.css" />
+ <link rel="stylesheet" href="_content/BlueBlazor/blue-web/style.min.css" />
```
