import { render, screen } from '@testing-library/react';
import { MessageBubble } from '../Chat/MessageBubble';
import { ChatMessage } from '../../types/chat';

describe('MessageBubble', () => {
  const mockMessage: ChatMessage = {
    id: '1',
    content: 'Test message',
    timestamp: new Date('2023-01-01T10:00:00Z'),
    type: 'user'
  };

  it('renders user message correctly', () => {
    render(<MessageBubble message={mockMessage} />);
    
    expect(screen.getByText('Test message')).toBeInTheDocument();
    expect(screen.getByText('10:00 AM')).toBeInTheDocument();
  });

  it('renders bot message correctly', () => {
    const botMessage = { ...mockMessage, type: 'bot' as const };
    render(<MessageBubble message={botMessage} />);
    
    expect(screen.getByText('Test message')).toBeInTheDocument();
  });

  it('applies correct styling for user messages', () => {
    const { container } = render(<MessageBubble message={mockMessage} />);
    
    expect(container.firstChild).toHaveClass('justify-end');
  });

  it('applies correct styling for bot messages', () => {
    const botMessage = { ...mockMessage, type: 'bot' as const };
    const { container } = render(<MessageBubble message={botMessage} />);
    
    expect(container.firstChild).toHaveClass('justify-start');
  });
});