import * as React from "react";

interface ICSearchInputProps {}

interface ICSearchInputState {
    value: string;
}

export default class CSearchInput extends React.Component<ICSearchInputProps, ICSearchInputState> {
    private textareaRef: React.RefObject<HTMLTextAreaElement | null> = React.createRef<HTMLTextAreaElement | null>();

    state: ICSearchInputState = {
        value: ""
    };

    componentDidUpdate(prevProps: ICSearchInputProps, prevState: ICSearchInputState) {
        if (prevState.value !== this.state.value && this.textareaRef.current) {
            const textarea = this.textareaRef.current;
            textarea.style.height = "auto";
            textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
        }
    }

    private handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        this.setState({ value: event.target.value });
    };

    private handleSubmit = (event?: React.SubmitEvent<HTMLFormElement>) => {
        if (event) event.preventDefault();
        
        const { value } = this.state;
        
        if (!value.trim()) return;
        
        this.setState({ value: "" });
    };

    private handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            this.handleSubmit();
        }
    };

    render() {
        const { value } = this.state;
        const isValueEmpty = !value.trim();

        return (
            <div className="search-input-sticky-footer d-flex justify-content-center">
                <div className="search-input-input-pill w-100">
                    <form onSubmit={this.handleSubmit} className="d-flex flex-column p-2 ps-4 pe-3">
                        
                        <div className="d-flex align-items-start w-100">
                            <textarea
                                ref={this.textareaRef}
                                rows={1}
                                value={value}
                                onChange={this.handleInputChange}
                                onKeyDown={this.handleKeyDown}
                                placeholder="Search..."
                                className="form-control search-input-textarea w-100 pe-3 py-2"
                            />
                        </div>

                        <div className="d-flex align-items-center justify-content-between mt-2 pt-1">
                            <div className="d-flex align-items-center gap-1">
                                <button
                                    type="button"
                                    className="btn btn-search-input-icon"
                                    title="Upload file"
                                >
                                    <i className="bi bi-paperclip"></i>
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-search-input-icon"
                                    title="Add image"
                                >
                                    <i className="bi bi-image"></i>
                                </button>
                            </div>

                            <div className="d-flex align-items-center gap-1">
                                <button
                                    type="button"
                                    className="btn btn-search-input-icon"
                                    title="Use microphone"
                                >
                                    <i className="bi bi-mic"></i>
                                </button>
                                
                                <button
                                    type="submit"
                                    disabled={isValueEmpty}
                                    className={`btn btn-search-input-icon ${!isValueEmpty ? "btn-submit-active" : ""}`}
                                    title="Submit"
                                >
                                    <i className="bi bi-send"></i>
                                </button>
                            </div>
                        </div>

                    </form>
                </div>
            </div>
        );
    }
}