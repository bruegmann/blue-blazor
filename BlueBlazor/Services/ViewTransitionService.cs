using Microsoft.JSInterop;

namespace BlueBlazor.Services;

/// <summary>
/// Provides a helper method to use view transitions in a Blazor application, enabling smooth visual transitions
/// between UI states.
///
/// Good to know:
///
/// * Change your state inside the callback and call `StateHasChanged()` there.
/// * `await` the call. It completes as soon as the callback has run and the DOM is updated. It doesn't wait for the
///   animation. Exceptions thrown by the callback are passed on to you. If you discard the task (`_ = Run(...)`), you won't notice them.
/// * The callback always runs exactly once, even if there is no animation. That's the case when the browser doesn't support
///   view transitions, when the user prefers reduced motion or when the browser skips the transition.
/// * Every `view-transition-name` has to be unique among all elements rendered at the same time. If a name exists twice,
///   the browser skips the whole transition. Use [CreateId](components/create-id) to generate unique names.
/// * Only name elements that should move on their own. Each name is an additional layer to animate. Everything else cross-fades with the page.
/// * Only one transition can run at a time. A new one ends the animation of the previous one.
/// </summary>
public class ViewTransitionService
{
    /// <summary>
    /// How long to wait for the browser while the callback isn't running. If the connection is lost, there will never be an answer.
    /// </summary>
    private static readonly TimeSpan BrowserTimeout = TimeSpan.FromSeconds(10);

    private readonly IJSRuntime _jSRuntime;

    public ViewTransitionService(IJSRuntime jSRuntime)
    {
        _jSRuntime = jSRuntime;
    }

    /// <inheritdoc cref="Run(Action)"/>
    public Task Run(Func<Task> callback) => RunInternal(callback);

    /// <summary>
    /// Runs the callback inside a view transition. Completes when the callback has run and the DOM is updated,
    /// without waiting for the animation. Exceptions of the callback are passed on to the caller.
    /// </summary>
    public Task Run(Action callback) => RunInternal(() =>
    {
        callback();
        return Task.CompletedTask;
    });

    private async Task RunInternal(Func<Task> callback)
    {
        using var timeout = new CancellationTokenSource(BrowserTimeout);
        var invocation = new CallbackInvocation(callback, timeout);
        using var reference = DotNetObjectReference.Create(invocation);

        try
        {
            await _jSRuntime.InvokeVoidAsync(
                "window.blueBlazor.startViewTransition",
                timeout.Token,
                reference,
                nameof(CallbackInvocation.Invoke)
            );
        }
        catch (Exception ex) when (invocation.HasStarted || ex is JSDisconnectedException or OperationCanceledException)
        {
            // Either the callback itself failed, then its original exception is thrown below,
            // or the browser is gone, then the callback runs below without a transition.
        }

        await invocation.Invoke();
    }

    /// <summary>
    /// Makes sure the callback runs only once, no matter if the browser or the service asks for it first.
    /// </summary>
    private sealed class CallbackInvocation
    {
        private readonly Lazy<Task> _run;

        public CallbackInvocation(Func<Task> callback, CancellationTokenSource timeout)
        {
            _run = new(async () =>
            {
                // The callback may take as long as it needs to.
                timeout.CancelAfter(Timeout.InfiniteTimeSpan);
                try
                {
                    await callback();
                }
                finally
                {
                    timeout.CancelAfter(BrowserTimeout);
                }
            });
        }

        public bool HasStarted => _run.IsValueCreated;

        [JSInvokable]
        public Task Invoke() => _run.Value;
    }
}
