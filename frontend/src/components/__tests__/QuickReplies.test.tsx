import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import { QuickReplies } from '../Chat/QuickReplies';

describe('QuickReplies', () => {
  const mockOptions = ['Option 1', 'Option 2', 'Option 3'];
  const mockOnOptionClick = vi.fn();

  beforeEach(() => {
    mockOnOptionClick.mockClear();
  });

  it('renders all options', () => {
    render(<QuickReplies options={mockOptions} onOptionClick={mockOnOptionClick} />);
    
    mockOptions.forEach(option => {
      expect(screen.getByText(option)).toBeInTheDocument();
    });
  });

  it('calls onOptionClick when option is clicked', () => {
    render(<QuickReplies options={mockOptions} onOptionClick={mockOnOptionClick} />);
    
    fireEvent.click(screen.getByText('Option 1'));
    
    expect(mockOnOptionClick).toHaveBeenCalledWith('Option 1');
  });

  it('disables buttons when disabled prop is true', () => {
    render(<QuickReplies options={mockOptions} onOptionClick={mockOnOptionClick} disabled />);
    
    const button = screen.getByText('Option 1');
    expect(button).toBeDisabled();
  });

  it('does not render when options array is empty', () => {
    const { container } = render(<QuickReplies options={[]} onOptionClick={mockOnOptionClick} />);
    
    expect(container.firstChild).toBeNull();
  });
});