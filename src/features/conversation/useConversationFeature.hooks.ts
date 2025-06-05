import { useEffect, useRef, useState } from "react";
import { useLazyQuery, useMutation } from "@apollo/client";
import {
  CREATE_MESSAGE,
  FIND_ALL_MESSAGES_BY_CONNECTION_ID,
} from "../../utils/apis";
import { useSocket } from "../../context/SocketContext";
import { Message } from "../../types/entities";

// interface Message {
//   connectionId: string;
//   id: string;
//   content: string;
//   sender: "me" | "other";
//   createdAt: string;
//   status: "sent" | "delivered" | "read";
//   isEdited?: boolean;
//   senderId?: string;
// }

interface UseConversionProps {
  chatId: any;
  handleOpenCall: (
    type: "audio" | "video",
    direction?: "incoming" | "outgoing" | ""
  ) => void;
}

export const useConversation = (props: UseConversionProps) => {
  const { chatId, handleOpenCall } = props;
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const emojiPickerRef = useRef<HTMLDivElement>(null);
  const emojiWrapperRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const [createMessage] = useMutation(CREATE_MESSAGE);
  const [fetchMessages, { data }] = useLazyQuery(
    FIND_ALL_MESSAGES_BY_CONNECTION_ID,
    {
      fetchPolicy: "network-only",
    }
  );

  const { socket } = useSocket();
  const authToken = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("mumu_user") ?? "{}");

  const emojiList = [
    "😊",
    "😂",
    "😍",
    "👍",
    "🔥",
    "🎉",
    "😎",
    "🙏",
    "😢",
    "❤️",
  ];

  // Click outside to close emoji picker
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        emojiWrapperRef.current &&
        !emojiWrapperRef.current.contains(event.target as Node)
      ) {
        setShowEmojiPicker(false);
      }
    };

    if (showEmojiPicker) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showEmojiPicker]);

  const scrollToBottom = () => {
    setTimeout(() => {
      scrollRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100); // Delay to allow DOM render, better for mobile
  };

  // Fetch messages on mount or chatId change
  useEffect(() => {
    if (chatId) {
      fetchMessages({
        variables: { connectionId: chatId },
        context: {
          headers: { Authorization: `Bearer ${authToken}` },
        },
      });
    }
  }, [chatId]);

  console.log(chatId);

  useEffect(() => {
    if (data?.findAllMessagesByConnectionId?.data) {
      setMessages(data.findAllMessagesByConnectionId.data);
    }
  }, [data]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (
    callType: "audio call" | "video call" | "" = ""
  ) => {
    if (newMessage.trim() === "" && callType == "") return;

    let input = {
      connectionId: chatId,
      content: newMessage,
      messageType: "text",
      mediaUrl: null,
      isGroup: false,
    };
    if (callType != "") {
      input.content = callType;
      input.messageType = "call";
    }

    createMessage({
      variables: { createMessageInput: input },
      context: {
        headers: { Authorization: `Bearer ${authToken}` },
      },
    })
      .then((response) => {
        const newMsg = response.data.createMessage.data;
        setMessages((prev) =>
          prev.some((m) => m.id === newMsg.id) ? prev : [...prev, newMsg]
        );
        setNewMessage("");
      })
      .catch((err) => {
        console.error("Message send failed:", err);
      });
  };

  // Listen for real-time socket message
  useEffect(() => {
    if (!socket) return;

    const handleNewMessage = (socketMsg: Message) => {
      console.log(messages, "📱 Received new message via socket:", socketMsg);
      setMessages((prev) => {
        return [...prev, socketMsg]
      });
      // setMessages((prev) => messages.some((m) => m.id == socketMsg.id) || chatId != socketMsg.connectionId ? prev: [...prev, socketMsg]);

      if (
        socketMsg.content == "audio call" &&
        socketMsg.messageType == "call"
      ) {
        handleOpenCall("audio", "incoming");
      } else if (
        socketMsg.content == "video call" &&
        socketMsg.messageType == "call"
      ) {
        handleOpenCall("video", "incoming");
      }
    };

    socket.on("new_message", handleNewMessage);
    return () => {
      socket.off("new_message", handleNewMessage);
    };
  }, [socket]);

  const handleEmojiClick = (emoji: string) => {
    setNewMessage((prev) => prev + emoji);
  };

  console.log("hoook messages: ", messages);

  return {
    messages,
    newMessage,
    setNewMessage,
    handleSendMessage,
    emojiList,
    handleEmojiClick,
    showEmojiPicker,
    setShowEmojiPicker,
    emojiPickerRef,
    emojiWrapperRef,
    scrollRef,
    user,
  };
};
