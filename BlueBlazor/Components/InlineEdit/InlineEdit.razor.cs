using BlueBlazor.Shared;
using Microsoft.AspNetCore.Components;
using System.Reflection.Metadata;

namespace BlueBlazor.Components;

/// <summary>
/// A wrapper component that allows inline editing of content.
/// It starts in read mode and when the user clicks on the content, it switches to edit mode.
/// 
/// Inline edit is designed to be used deeper inside a context, which handles state for edit mode.
/// That's why the state for the edit mode and the event callback have to be passed as cascading parameters.
/// Take a look at the example in the docs to see how to use it.
/// 
/// The component itself passes two cascading parameters down to its children:
/// * `"ControlId"` with value `@Id`.
/// * `"AutoFocus"` with value `true`.
///
/// By default, an inline edit doesn't have its own `view-transition-name`. During a view transition it moves and fades together with its surroundings.
/// If fields should move individually, add the class `inline-edit-view-transition` to the component or to any element around multiple inline edits.
/// The name is generated from the ID, so IDs have to be unique. Use it only for small areas, because the browser has to animate every field separately.
/// </summary>
public partial class InlineEdit : BlueComponentBase
{
    private bool _showEdit;
    public bool ShowEdit
    {
        get => _showEdit; set
        {
            _showEdit = value;
            if (InlineEditGroup != null)
            {
                InlineEditGroup.SetActiveInlineEdit(value ? this : null);
            }
        }
    }

    private string _generatedId = "InlineEdit-" + Guid.NewGuid().ToString();
    private string IdValue => Id ?? ControlId ?? _generatedId;

    private string? ClassValue => new CssBuilder("inline-edit").AddClass(Class).Build();

    private string? StyleValue => new StyleBuilder($"--vtn: inline-edit-{IdValue}").AddStyle(Style).Build();

    private string? HeaderClassValue => new CssBuilder("blue-label")
        .AddClass("visually-hidden", HeaderHidden).Build();

    private bool ShowEditValue => InlineEditGroup?.ActiveInlineEdit == this || InlineEditGroup is null && _showEdit;

    /// <summary>
    /// Content for edit mode.
    /// </summary>
    [Parameter]
    public RenderFragment? ChildContent { get; set; }

    /// <summary>
    /// Content for read mode. If you just need to display a string, you should use `ReadText` instead.
    /// </summary>
    [Parameter]
    public RenderFragment? ReadContent { get; set; }

    /// <summary>
    /// Content for both edit and read mode.
    /// </summary>
    [Parameter]
    public RenderFragment? SharedContent { get; set; }

    [Parameter]
    public RenderFragment? AfterContent { get; set; }

    /// <summary>
    /// Text that will displayed in read mode.
    /// </summary>
    [Parameter]
    public string? ReadText { get; set; }

    /// <summary>
    /// If you use `ReadContent`, with this parameter you can control when the value is empty.
    /// If true, a placeholder will be shown.
    /// When you use `ReadText`, this parameter is ignored and the placeholder will be shown when the text is null or empty.
    /// </summary>
    [Parameter]
    public bool ReadIsEmpty { get; set; } = false;

    /// <summary>
    /// Optional, by default an unique ID will be generated.
    /// </summary>
    [Parameter]
    public string? Id { get; set; }

    [Parameter]
    public string? Header { get; set; }

    [Parameter]
    public RenderFragment? HeaderContent { get; set; }

    [Parameter]
    public bool HeaderHidden { get; set; }

    [Parameter]
    public bool ConfirmOnLoseFocus { get; set; }

    /// <summary>
    /// By default if the edit form is submitted, the confirm action will be fired.
    /// You can prevent this. Might be useful if your edit view is more complex and has forms in itself.
    /// </summary>
    [Parameter]
    public bool PreventConfirmOnSubmit { get; set; }

    /// <summary>
    /// Adds spacing for edit view. You might want to do this when your child content is something else but a `.form-control`.
    /// </summary>
    [Parameter]
    public bool SpacingForEdit { get; set; }

    [Parameter]
    public bool EditDisabled { get; set; }

    [Parameter]
    public string? WrapperId { get; set; }

    [CascadingParameter(Name = "Disabled")]
    protected bool Disabled { get; set; } = false;

    [CascadingParameter(Name = "EditMode")]
    protected bool? EditMode { get; set; } = null;

    [CascadingParameter(Name = "EditModeChanged")]
    protected EventCallback<bool> EditModeChanged { get; set; }

    [CascadingParameter(Name = "ControlId")]
    protected string? ControlId { get; set; }

    [CascadingParameter]
    private InlineEditGroup? InlineEditGroup { get; set; }

    protected override void OnParametersSet()
    {
        if (EditMode == false)
        {
            _showEdit = false;
        }
    }

    private void ToggleShowEdit()
    {
        _showEdit = !_showEdit;
        InlineEditGroup?.ToggleActiveInlineEdit(this);
    }

    private async Task EditRequested()
    {
        if (EditMode == false)
        {
            await EditModeChanged.InvokeAsync(true);
        }
        _showEdit = true;

        InlineEditGroup?.ToggleActiveInlineEdit(this);
    }

    private void OnClickSubmitButton()
    {
        if (PreventConfirmOnSubmit)
        {
            ToggleShowEdit();
        }
    }
}
