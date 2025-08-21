import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  FaArrowLeft,
  FaPaperclip,
  FaPaperPlane,
  // FaRegSmile,
} from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  FetchDetailById,
  FetchOrderChatMessage,
  readOrderStatus,
  uploadFile,
} from "../../redux/features/orders/orderAction";
import { jwtDecode } from "jwt-decode";
import { socket } from "../../utlis/socketInstance";
import {
  appendOrderChatMessage,
  setFileType,
  setMessage,
  setUploadFile,
} from "../../redux/features/orders/orderSlice";
import BackButton from "../../modules/common/BackButton";
import { IMAGE_BASE_URL } from "../../../_metronic/helpers";
import { Container, Card, Button, InputGroup, FormControl, Image } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import dayjs from "dayjs";
import isToday from "dayjs/plugin/isToday";
import isYesterday from "dayjs/plugin/isYesterday";
dayjs.extend(isToday);
dayjs.extend(isYesterday);

/** Utility to show "Today" / "Yesterday" / full date */
const getDateLabel = (iso: string) => {
  const d = dayjs(iso);
  if (d.isToday()) return "Today";
  if (d.isYesterday()) return "Yesterday";
  return d.format("MMMM D, YYYY");
};

/* --- dummy data (left as‑is) --- */
const dummyChats = [
  {
    id: "1",
    name: "James Johnson",
    avatar: "https://i.pravatar.cc/150?img=1",
    lastMessage: "You: Opripiced um vajmouf...",
    time: "6 minutes",
  },
];

export const OrderChat: React.FC = () => {
  const navigate = useNavigate();
  const [selectedChat] = useState(dummyChats[0]);
  const { id } = useParams();
  const dispatch: any = useDispatch();
  const {
    chatMessages,
    selectedOrder,
    message,
    uploadFileArr,
    fileType,
  } = useSelector((state: any) => state.ordersSlice);

  const token = localStorage.getItem("token");
  const senderDetail: any = token ? jwtDecode(token) : {};

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  /* ---------------- data / effects ---------------- */

  useEffect(()=>{
   dispatch(readOrderStatus({id:id}))

  },[id])

  useEffect(() => {
    if (id) {
      dispatch(FetchOrderChatMessage({ id }));
      dispatch(FetchDetailById({ id }));
    }
  }, [id]);

  useEffect(() => {
    if (!socket.connected) socket.connect();

    socket.on("connect", () => console.log("Socket connected:", socket.id));
    socket.on("connect_error", (err) =>
      console.error("Socket connection error:", err)
    );

    return () => {
      socket.off("connect");
      socket.off("connect_error");
    };
  }, []);

  useEffect(() => {
    if (id && senderDetail?.id) {
      socket.emit("joinRoom", { orderId: id });
      dispatch(FetchDetailById({ id }));
      return () => {
        socket.emit("leaveRoom", { orderId: id, userId: senderDetail.id });
      };
    }
  }, [id, senderDetail?.id]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages]);

  // Scroll to bottom when component mounts and when chatMessages are loaded
  useEffect(() => {
    if (chatMessages && chatMessages.length > 0) {
      dispatch(readOrderStatus({id:id}))
      const timer = setTimeout(() => {
        if (messagesEndRef.current) {
          messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
        }
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [chatMessages?.length]);

  // Additional scroll effect to ensure scroll on page load
  useEffect(() => {
    const timer = setTimeout(() => {
      if (messagesEndRef.current) {
        messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (uploadFileArr?.length) {
      const url = `${IMAGE_BASE_URL.replace(/\/?$/, "/")}${uploadFileArr[0]}`;
      const newMsg = {
        orderId: id,
        senderId: senderDetail?.id,
        receiverId: selectedOrder?.customerId,
        message,
        image: fileType.startsWith("image/") ? url : "",
        document: !fileType.startsWith("image/") ? url : "",
        createdBy: senderDetail?.id,
        createdAt: new Date().toISOString(),
      };

      socket.emit("sendMessage", newMsg);
      dispatch(setMessage(""));
      dispatch(setFileType(""));
      dispatch(setUploadFile([]));
      if (messagesEndRef.current) {
        messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [uploadFileArr?.length]);

  /** inbound socket listener */
  // useEffect(() => {
  //   const handler = (msg: any) => {
  //     console.log('msg==>',msg);
  //     if((msg?.orderId === id) && (msg?.receiverId === senderDetail?.id)){
  //       console.log(msg,'msg')
  //       dispatch(appendOrderChatMessage(msg))
  //     }
  //   };
  //   socket.on("newMessage", handler);
  //   return () => {
  //     socket.off("newMessage", handler);
  //   };
  // }, [dispatch]);

  // useEffect(() => {
  //   socket.on("newMessage", (data: any) => {
  //     console.log('Received test event+++++:', data);
  //     if((data?.orderId === id) && (data?.receiverId === senderDetail?.id)){
  //       console.log('222222222');          
  //       dispatch(appendOrderChatMessage(data))
  //     }
  //   });

  //   return () => {
  //     socket.off("notification");
  //   };
  // }, [dispatch]);

  /* --------- handlers --------- */
  const sendMessageSocket = () => {
    if (!message.trim()) return;
    const newMsg = {
      orderId: id,
      senderId: senderDetail?.id,
      receiverId: selectedOrder?.customerId,
      message,
      image: "",
      document: "",
      createdBy: senderDetail?.id,
      createdAt: new Date().toISOString(),
    };
    socket.emit("sendMessage", newMsg);
    dispatch(setMessage(""));
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("photos", file);
    dispatch(setFileType(file.type));
    dispatch(uploadFile({ values: formData }));
  };

  const groupedMessages: Record<string, any[]> = useMemo(() => {
    return (chatMessages || []).reduce((acc, msg) => {
      const label = getDateLabel(msg.createdAt);
      if (!acc[label]) acc[label] = [];
      acc[label].push(msg);
      return acc;
    }, {} as Record<string, any[]>);
  }, [chatMessages]);

  return (
    <Container fluid className="bg-light min-vh-100 d-flex align-items-center justify-content-center py-4">
      <Card className="w-100 shadow-lg border-0" style={{ maxWidth: "1000px", height: "85vh" }}>
        <Card.Body className="d-flex flex-column p-0">
          {/* ---------- header ---------- */}
          <Card.Header className="bg-white border-bottom py-3">
            <div className="d-flex align-items-center gap-3">
              <FaArrowLeft
                size={20}
                className="text-muted cursor-pointer"
                onClick={() => navigate(-1)}
              />
              <Image
                src={selectedChat.avatar}
                alt="avatar"
                roundedCircle
                width={50}
                height={50}
                className="border"
              />
              <h5 className="mb-0 fw-bold" style={{ fontSize: "1.2rem" }}>
                {selectedOrder?.customer?.name}
              </h5>
            </div>
          </Card.Header>

          {/* ---------- body ---------- */}
          <div
            className="flex-grow-1 overflow-auto p-4 d-flex flex-column gap-4"
            style={{ backgroundColor: "#f9fafb" }}
          >
            {Object.entries(groupedMessages).map(([label, msgs]) => (
              <div key={label}>
                <div className="text-center text-secondary my-3 fw-medium" style={{ fontSize: "1rem" }}>
                  {label}
                </div>
                {msgs.map((msg, idx) => {
                  const isMe = msg.senderId === senderDetail.id;
                  const hasImage = Boolean(msg.image);
                  const hasDocument = Boolean(msg.document);
                  const time = dayjs(msg.createdAt).format("hh:mm A");

                  return (
                    <div
                      key={idx}
                      className={`d-flex ${isMe ? "justify-content-end" : "justify-content-start"} mb-3`}
                    >
                      <div
                        className={`p-3 rounded-3 shadow-sm ${isMe ? "bg-primary text-white" : "bg-white border"}`}
                        style={{ maxWidth: "70%", fontSize: "1rem" }}
                      >
                        {msg.message && (
                          <div className={hasImage || hasDocument ? "mb-2" : ""}>
                            {msg.message}
                          </div>
                        )}
                        {hasImage && (
                          <Image
                            src={msg.image}
                            alt="attachment"
                            className="rounded mb-2"
                            style={{ maxWidth: "250px" }}
                          />
                        )}
                        {hasDocument && (
                          <a
                            href={msg.document}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`d-flex align-items-center gap-2 text-decoration-underline ${isMe ? "text-white" : "text-primary"}`}
                            style={{ fontSize: "1rem" }}
                            onClick={(e) => {
                              e.preventDefault(); 
                              const baseUrl = "https://peakup-content.s3.ap-southeast-1.amazonaws.com";
                              const fullUrl = msg.document.startsWith("http")
                                ? msg.document
                                : `${baseUrl}/${msg.document.replace(/^\//, "")}`;
                              console.log("Downloading from:", fullUrl); 
                              const link = document.createElement("a");
                              link.href = fullUrl;
                              link.download = msg.document.split("/").pop() || "downloaded-file"; 
                              document.body.appendChild(link);
                              link.click();
                              document.body.removeChild(link); // Clean up
                            }}
                          >
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke={isMe ? "#ffffff" : "#0d6efd"}
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                              <polyline points="7 10 12 15 17 10" />
                              <line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                            {msg.document.split("/").pop() || "Download file"}
                          </a>
                        )}

                        <div className={`text-${isMe ? "white" : "muted"} text-end mt-2`} style={{ fontSize: "0.9rem" }}>
                          {time}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <Card.Footer className="bg-white border-top py-3">
            <InputGroup className="rounded-3">
              <FormControl
                type="text"
                value={message}
                onChange={(e) => dispatch(setMessage(e.target.value))}
                placeholder="Type a message..."
                onKeyDown={(e) => e.key === "Enter" && sendMessageSocket()}
                className="border rounded-start-3"
                style={{ fontSize: "1rem" }}
              />
              <InputGroup.Text className="bg-white border">
                <FaPaperclip
                  size={20}
                  className="text-muted cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                />
                <input
                  type="file"
                  ref={fileInputRef}
                  className="d-none"
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg,.gif"
                  onChange={handleFileSelect}
                />
              </InputGroup.Text>
              <Button
                onClick={sendMessageSocket}
                variant="primary"
                className="rounded-end-3"
                style={{ background: "linear-gradient(to right, #0052cc, #2684ff)", fontSize: "1rem" }}
              >
                <FaPaperPlane size={18} />
              </Button>
            </InputGroup>
          </Card.Footer>
        </Card.Body>
      </Card>
    </Container>
  );
};