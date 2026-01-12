import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { ArrowLeft, MessageSquare, Send, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { ChatMessage } from "@shared/schema";

export default function Chat() {
  const [, setLocation] = useLocation();
  const [message, setMessage] = useState("");
  const { toast } = useToast();

  const { data: chatHistory, isLoading } = useQuery<ChatMessage[]>({
    queryKey: ['/api/chat', 'default_user', 50],
    queryFn: async () => {
      const response = await apiRequest('GET', '/api/chat?userId=default_user&limit=50');
      return response.json();
    },
  });

  const chatMutation = useMutation({
    mutationFn: async ({ message }: { message: string }) => {
      const response = await apiRequest('POST', '/api/chat', { 
        message, 
        userId: 'default_user' 
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/chat', 'default_user', 50] });
      setMessage("");
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      chatMutation.mutate({ message: message.trim() });
    }
  };

  const quickQuestions = [
    "How many calories should I eat daily?",
    "What's a good high-protein breakfast?",
    "Can you suggest healthy snacks?",
    "How do I meal prep for the week?",
    "What foods help with energy?",
    "Best foods for weight loss?",
    "How to eat more vegetables?",
    "Quick healthy dinner ideas?"
  ];

  return (
    <div className="max-w-md mx-auto bg-white shadow-2xl min-h-screen flex flex-col">
      {/* Header */}
      <header className="nutri-gradient text-white p-4 flex items-center justify-between">
        <Button 
          variant="ghost" 
          size="icon"
          className="hover:bg-white hover:bg-opacity-10 text-white"
          onClick={() => setLocation('/')}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-bold">AI Nutrition Assistant</h1>
        <div className="w-10" />
      </header>

      {/* Chat Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {/* Welcome Message */}
          {(!chatHistory || chatHistory.length === 0) && (
            <Card>
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-700 mb-2">
                      <span className="font-semibold">Hi! I'm NutriBot 🤖</span>
                    </p>
                    <p className="text-sm text-gray-600">
                      I can help you with nutrition questions, meal planning, weight management, 
                      cooking tips, dietary advice, and more! Ask me anything about food and health.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Chat History */}
          {chatHistory?.map((chat) => (
            <div key={chat.id} className="space-y-3">
              {/* User Message */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <User className="h-4 w-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-700">{chat.message}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* AI Response */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <Bot className="h-4 w-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-gray-700 whitespace-pre-wrap">
                        {chat.response}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}

          {/* Loading Message */}
          {chatMutation.isPending && (
            <Card>
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <div className="animate-spin w-4 h-4 border-2 border-primary border-t-transparent rounded-full"></div>
                      <span className="text-sm text-gray-500">Thinking...</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </ScrollArea>

      {/* Quick Questions */}
      {(!chatHistory || chatHistory.length === 0) && (
        <div className="p-4 border-t">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Quick Questions</h3>
          <div className="space-y-2">
            {quickQuestions.map((question) => (
              <Button
                key={question}
                variant="outline"
                size="sm"
                className="w-full justify-start text-left h-auto py-2"
                onClick={() => {
                  setMessage(question);
                  chatMutation.mutate({ message: question });
                }}
              >
                <MessageSquare className="h-3 w-3 mr-2 text-primary flex-shrink-0" />
                <span className="text-xs">{question}</span>
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Message Input */}
      <form onSubmit={handleSubmit} className="p-4 border-t">
        <div className="flex space-x-2">
          <Input
            type="text"
            placeholder="Ask me anything about nutrition..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1"
            disabled={chatMutation.isPending}
          />
          <Button 
            type="submit" 
            disabled={!message.trim() || chatMutation.isPending}
            className="px-3"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </form>
    </div>
  );
}
