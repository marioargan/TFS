import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from './ui/sheet';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Send } from 'lucide-react';
import { Comment } from './types';

interface CommentsDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  taskId: string;
}

export function CommentsDrawer({ open, onOpenChange, taskId }: CommentsDrawerProps) {
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      author: 'María García',
      content: 'He comenzado a trabajar en esta tarea. Debería estar lista para el viernes.',
      timestamp: '2025-01-16T10:30:00',
      taskId,
    },
    {
      id: '2',
      author: 'Carlos López',
      content: '@Maria necesito que revises el diseño antes de continuar con la implementación.',
      timestamp: '2025-01-16T14:15:00',
      taskId,
    },
  ]);

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment: Comment = {
        id: Date.now().toString(),
        author: 'Tú',
        content: newComment,
        timestamp: new Date().toISOString(),
        taskId,
      };
      setComments([...comments, comment]);
      
      // Check for mentions
      const mentionRegex = /@(\w+)/g;
      const mentions = newComment.match(mentionRegex);
      if (mentions) {
        mentions.forEach((mention) => {
          const username = mention.substring(1);
          // Trigger mention notification
          window.dispatchEvent(
            new CustomEvent('taskMention', {
              detail: {
                taskId,
                mentionedBy: 'Tú',
                username,
              },
            })
          );
        });
      }
      
      setNewComment('');
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return new Intl.DateTimeFormat('es-ES', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>Comentarios</SheetTitle>
          <SheetDescription>
            Discute sobre esta tarea con tu equipo. Usa @ para mencionar a alguien.
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-col h-[calc(100vh-140px)] mt-6">
          <div className="flex-1 overflow-y-auto space-y-4 mb-4">
            {comments.map((comment) => (
              <div key={comment.id} className="flex gap-3">
                <Avatar className="h-8 w-8 flex-shrink-0">
                  <AvatarFallback className="bg-blue-600 text-white">
                    {comment.author.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-sm">{comment.author}</span>
                    <span className="text-xs text-muted-foreground">
                      {formatTimestamp(comment.timestamp)}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{comment.content}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t pt-4">
            <div className="flex gap-2">
              <Textarea
                placeholder="Escribe un comentario... (usa @ para mencionar)"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleAddComment();
                  }
                }}
                className="min-h-[80px]"
              />
              <Button
                onClick={handleAddComment}
                className="bg-blue-600 hover:bg-blue-700"
                size="icon"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
