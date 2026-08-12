import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ChatInput } from '@/components/qa/ChatInput';

function getTextarea() {
  return screen.getByPlaceholderText(/ask a financial question/i);
}

function getSendButton() {
  return screen.getByRole('button');
}

describe('ChatInput', () => {
  it('sends the trimmed question when the Send button is clicked', async () => {
    const user = userEvent.setup();
    const onSend = vi.fn().mockResolvedValue(undefined);
    render(<ChatInput isLoading={false} onSend={onSend} />);

    await user.type(getTextarea(), '  What was revenue?  ');
    await user.click(getSendButton());

    expect(onSend).toHaveBeenCalledWith('What was revenue?');
  });

  it('sends on Enter without Shift, and clears the textarea', async () => {
    const user = userEvent.setup();
    const onSend = vi.fn().mockResolvedValue(undefined);
    render(<ChatInput isLoading={false} onSend={onSend} />);

    const textarea = getTextarea();
    await user.type(textarea, 'What was net income?{Enter}');

    expect(onSend).toHaveBeenCalledWith('What was net income?');
    expect(textarea).toHaveValue('');
  });

  it('does not send on Shift+Enter, allowing a newline instead', async () => {
    const user = userEvent.setup();
    const onSend = vi.fn().mockResolvedValue(undefined);
    render(<ChatInput isLoading={false} onSend={onSend} />);

    const textarea = getTextarea();
    await user.type(textarea, 'Line one{Shift>}{Enter}{/Shift}Line two');

    expect(onSend).not.toHaveBeenCalled();
    expect(textarea).toHaveValue('Line one\nLine two');
  });

  it('disables the Send button when the input is empty or whitespace-only', async () => {
    const user = userEvent.setup();
    const onSend = vi.fn().mockResolvedValue(undefined);
    render(<ChatInput isLoading={false} onSend={onSend} />);

    expect(getSendButton()).toBeDisabled();

    await user.type(getTextarea(), '   ');
    expect(getSendButton()).toBeDisabled();

    await user.type(getTextarea(), 'a');
    expect(getSendButton()).not.toBeDisabled();
  });

  it('disables both the textarea and Send button while isLoading is true', () => {
    render(<ChatInput isLoading={true} onSend={vi.fn()} />);

    expect(getTextarea()).toBeDisabled();
    expect(getSendButton()).toBeDisabled();
  });

  it('returns focus to the textarea after sending', async () => {
    const user = userEvent.setup();
    const onSend = vi.fn().mockResolvedValue(undefined);
    render(<ChatInput isLoading={false} onSend={onSend} />);

    const textarea = getTextarea();
    await user.type(textarea, 'What was revenue?');
    await user.click(getSendButton());

    expect(textarea).toHaveFocus();
  });
});
