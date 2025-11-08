import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { Trash2, Send } from "lucide-react";
import { toast } from "sonner";

interface TutorialCommentsProps {
  tutorialId: number;
}

export default function TutorialComments({ tutorialId }: TutorialCommentsProps) {
  const { user } = useAuth();
  const [newComment, setNewComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const commentsQuery = trpc.comments.list.useQuery({ tutorialId });
  const addCommentMutation = trpc.comments.add.useMutation();
  const deleteCommentMutation = trpc.comments.delete.useMutation();

  const handleAddComment = async () => {
    if (!newComment.trim()) {
      toast.error("Comentário não pode estar vazio");
      return;
    }

    setIsSubmitting(true);
    try {
      await addCommentMutation.mutateAsync({
        tutorialId,
        comment: newComment,
      });
      setNewComment("");
      commentsQuery.refetch();
      toast.success("Comentário adicionado com sucesso!");
    } catch (error) {
      toast.error("Erro ao adicionar comentário");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteComment = async (commentId: number) => {
    try {
      await deleteCommentMutation.mutateAsync({ commentId });
      commentsQuery.refetch();
      toast.success("Comentário removido");
    } catch (error) {
      toast.error("Erro ao remover comentário");
    }
  };

  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle>Comentários e Dicas</CardTitle>
        <CardDescription>Compartilhe suas dicas e resultados com a comunidade</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {user ? (
          <div className="space-y-3">
            <Textarea
              placeholder="Compartilhe sua dica ou resultado... (máx 1000 caracteres)"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              maxLength={1000}
              className="min-h-20"
            />
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-500">{newComment.length}/1000</span>
              <Button
                onClick={handleAddComment}
                disabled={isSubmitting || !newComment.trim()}
                className="bg-purple-600 hover:bg-purple-700"
              >
                <Send className="w-4 h-4 mr-2" />
                Enviar Comentário
              </Button>
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-600 py-4">Faça login para comentar</p>
        )}

        <div className="space-y-4 mt-6">
          {commentsQuery.isLoading ? (
            <p className="text-center text-gray-500">Carregando comentários...</p>
          ) : commentsQuery.data && commentsQuery.data.length > 0 ? (
            commentsQuery.data.map((comment) => (
              <div key={comment.id} className="border rounded-lg p-4 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-sm">
                      {comment.user?.name || "Usuário Anônimo"}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(comment.createdAt).toLocaleDateString("pt-BR", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  {user && user.id === comment.userId && (
                    <Button
                      onClick={() => handleDeleteComment(comment.id)}
                      size="sm"
                      variant="ghost"
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>
                <p className="text-sm text-gray-700 whitespace-pre-wrap">{comment.comment}</p>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 py-4">
              Nenhum comentário ainda. Seja o primeiro a compartilhar!
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
