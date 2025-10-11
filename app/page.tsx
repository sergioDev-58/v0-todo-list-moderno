"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Trash2,
  Plus,
  MessageCircle,
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  Sparkles,
  Check,
  CheckCheck,
  Send,
} from "lucide-react"
import { toast } from "@/hooks/use-toast"
import { motion, AnimatePresence } from "framer-motion"

interface Task {
  id: string
  text: string
  completed: boolean
  read: boolean
  createdAt: Date
}

interface WhatsAppMessage {
  id: string
  content: string
  timestamp: Date
  status: "sending" | "sent" | "delivered" | "read"
  phoneNumber?: string
}

export default function TodoApp() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [newTask, setNewTask] = useState("")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [isAdding, setIsAdding] = useState(false)
  const [whatsappMessages, setWhatsappMessages] = useState<WhatsAppMessage[]>([])
  const [isSending, setIsSending] = useState(false)

  const addTask = async () => {
    if (newTask.trim() !== "") {
      setIsAdding(true)

      // Simular um pequeno delay para mostrar a animação
      await new Promise((resolve) => setTimeout(resolve, 300))

      const task: Task = {
        id: Date.now().toString(),
        text: newTask.trim(),
        completed: false,
        read: false,
        createdAt: new Date(),
      }
      setTasks([...tasks, task])
      setNewTask("")
      setIsAdding(false)

      toast({
        title: "✨ Tarefa adicionada!",
        description: "Nova tarefa foi adicionada à sua lista.",
      })
    }
  }

  const toggleTask = (id: string) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)))
  }

  const toggleRead = (id: string) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, read: !task.read } : task)))
  }

  const removeTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id))
    toast({
      title: "🗑️ Tarefa removida",
      description: "A tarefa foi removida da sua lista.",
      variant: "destructive",
    })
  }

  const completedTasks = tasks.filter((task) => task.completed).length
  const readTasks = tasks.filter((task) => task.read).length
  const totalTasks = tasks.length

  // Simular progressão do status da mensagem WhatsApp
  const simulateWhatsAppDelivery = async (messageId: string) => {
    // Enviado (1 segundo)
    setTimeout(() => {
      setWhatsappMessages((prev) => prev.map((msg) => (msg.id === messageId ? { ...msg, status: "sent" } : msg)))
    }, 1000)

    // Entregue (3 segundos)
    setTimeout(() => {
      setWhatsappMessages((prev) => prev.map((msg) => (msg.id === messageId ? { ...msg, status: "delivered" } : msg)))
    }, 3000)

    // Lido (5-8 segundos - tempo aleatório para simular leitura real)
    const readDelay = 5000 + Math.random() * 3000
    setTimeout(() => {
      setWhatsappMessages((prev) => prev.map((msg) => (msg.id === messageId ? { ...msg, status: "read" } : msg)))
      toast({
        title: "✅ Mensagem lida!",
        description: "Sua lista foi lida no WhatsApp.",
      })
    }, readDelay)
  }

  const sendToWhatsApp = async () => {
    if (tasks.length === 0) {
      toast({
        title: "📝 Lista vazia",
        description: "Adicione algumas tarefas antes de enviar.",
        variant: "destructive",
      })
      return
    }

    setIsSending(true)

    const completedTasksList = tasks
      .filter((task) => task.completed)
      .map((task, index) => `${index + 1}. ${task.read ? "👁️" : "📋"} ${task.text}`)
      .join("\n")

    const readTasksList = tasks
      .filter((task) => task.read && !task.completed)
      .map((task, index) => `${index + 1}. 👁️ ${task.text}`)
      .join("\n")

    const unreadTasksList = tasks
      .filter((task) => !task.read && !task.completed)
      .map((task, index) => `${index + 1}. 📋 ${task.text}`)
      .join("\n")

    const progressPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
    const readPercentage = totalTasks > 0 ? Math.round((readTasks / totalTasks) * 100) : 0

    // Determinar emoji de progresso baseado na porcentagem
    const getProgressEmoji = (percentage: number) => {
      if (percentage === 100) return "🎉"
      if (percentage >= 80) return "🚀"
      if (percentage >= 60) return "💪"
      if (percentage >= 40) return "⚡"
      if (percentage >= 20) return "🌱"
      return "🎯"
    }

    // Determinar status motivacional
    const getMotivationalMessage = (percentage: number) => {
      if (percentage === 100) return "🏆 *PARABÉNS! TODAS AS TAREFAS CONCLUÍDAS!* 🏆"
      if (percentage >= 80) return "🔥 *QUASE LÁ! VOCÊ ESTÁ ARRASANDO!* 🔥"
      if (percentage >= 60) return "💪 *BOA! MAIS DA METADE CONCLUÍDA!* 💪"
      if (percentage >= 40) return "⚡ *CONTINUE ASSIM! VOCÊ CONSEGUE!* ⚡"
      if (percentage >= 20) return "🌱 *COMEÇANDO BEM! VAMOS NESSA!* 🌱"
      return "🎯 *FOCO E DETERMINAÇÃO! VAMOS COMEÇAR!* 🎯"
    }

    const currentDate = new Date()
    const weekDay = currentDate.toLocaleDateString("pt-BR", { weekday: "long" })
    const dateFormatted = currentDate.toLocaleDateString("pt-BR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
    const timeFormatted = currentDate.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    })

    const message =
      `📝✨ *MINHA LISTA DE TAREFAS* ✨📝\n` +
      `${"═".repeat(35)}\n\n` +
      `📊 *DASHBOARD GERAL* ${getProgressEmoji(progressPercentage)}\n` +
      `${"─".repeat(25)}\n` +
      `📈 Total de tarefas: *${totalTasks}*\n` +
      `✅ Concluídas: *${completedTasks}* (${progressPercentage}%)\n` +
      `👁️ Lidas: *${readTasks}* (${readPercentage}%)\n` +
      `⏳ Pendentes: *${totalTasks - completedTasks}*\n` +
      `📊 Taxa de conclusão: *${progressPercentage}%*\n\n` +
      `${getMotivationalMessage(progressPercentage)}\n\n` +
      `${"═".repeat(35)}\n\n` +
      (completedTasksList
        ? `✅🎉 *TAREFAS CONCLUÍDAS* (${completedTasks})\n` +
          `${"─".repeat(20)}\n` +
          `${completedTasksList}\n\n` +
          `🎊 *Parabéns pelas conquistas!* 🎊\n\n`
        : "") +
      (unreadTasksList
        ? `📋⚡ *TAREFAS PENDENTES - NÃO LIDAS* (${tasks.filter((task) => !task.read && !task.completed).length})\n` +
          `${"─".repeat(20)}\n` +
          `${unreadTasksList}\n\n` +
          `💡 *Dica: Marque como lida após revisar!* 💡\n\n`
        : "") +
      (readTasksList
        ? `👁️📌 *TAREFAS LIDAS - AGUARDANDO AÇÃO* (${tasks.filter((task) => task.read && !task.completed).length})\n` +
          `${"─".repeat(20)}\n` +
          `${readTasksList}\n\n` +
          `🎯 *Já revisadas, prontas para execução!* 🎯\n\n`
        : "") +
      `${"═".repeat(35)}\n\n` +
      `📅 *INFORMAÇÕES DA SESSÃO*\n` +
      `${"─".repeat(20)}\n` +
      `🗓️ Data: *${weekDay}, ${dateFormatted}*\n` +
      `🕐 Horário: *${timeFormatted}*\n` +
      `📱 Gerado via: *Todo List Moderno*\n\n` +
      `${"═".repeat(35)}\n\n` +
      `🚀 *CONTINUE FOCADO NA PRODUTIVIDADE!* 🚀\n` +
      `💪 *Cada tarefa concluída é uma vitória!* 💪\n` +
      `🌟 *Você está no caminho certo!* 🌟\n\n` +
      `${"─".repeat(35)}\n` +
      `✨ *Powered by Todo List Moderno* ✨\n` +
      `🎯 *Organize • Execute • Conquiste* 🎯`

    // Criar nova mensagem
    const newMessage: WhatsAppMessage = {
      id: Date.now().toString(),
      content: message,
      timestamp: new Date(),
      status: "sending",
      phoneNumber: phoneNumber || undefined,
    }

    setWhatsappMessages((prev) => [newMessage, ...prev])

    // Simular delay de envio
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = phoneNumber
      ? `https://wa.me/${phoneNumber.replace(/\D/g, "")}?text=${encodedMessage}`
      : `https://wa.me/?text=${encodedMessage}`

    window.open(whatsappUrl, "_blank")
    setIsSending(false)

    // Iniciar simulação de entrega
    simulateWhatsAppDelivery(newMessage.id)

    toast({
      title: "📱 Enviando para WhatsApp",
      description: "Sua lista foi formatada com detalhes completos!",
    })
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      addTask()
    }
  }

  // Substituir a função getStatusIcon por esta versão animada:

  const getStatusIcon = (status: WhatsAppMessage["status"]) => {
    switch (status) {
      case "sending":
        return (
          <motion.div className="flex items-center gap-1" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <motion.div
              className="flex gap-1"
              animate={{
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 1.5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              <motion.div
                className="w-1 h-1 bg-gray-400 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: 0,
                }}
              />
              <motion.div
                className="w-1 h-1 bg-gray-400 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: 0.2,
                }}
              />
              <motion.div
                className="w-1 h-1 bg-gray-400 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: 0.4,
                }}
              />
            </motion.div>
          </motion.div>
        )
      case "sent":
        return (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              type: "spring",
              stiffness: 500,
              damping: 25,
            }}
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
              }}
            >
              <Check className="w-4 h-4 text-gray-400" />
            </motion.div>
          </motion.div>
        )
      case "delivered":
        return (
          <motion.div className="relative">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 500,
                damping: 25,
              }}
            >
              <CheckCheck className="w-4 h-4 text-gray-400" />
            </motion.div>
            <motion.div
              className="absolute inset-0"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
              }}
            >
              <CheckCheck className="w-4 h-4 text-gray-300" />
            </motion.div>
          </motion.div>
        )
      case "read":
        return (
          <motion.div className="relative">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 500,
                damping: 25,
              }}
            >
              <motion.div
                animate={{
                  color: ["#9CA3AF", "#3B82F6", "#9CA3AF", "#3B82F6"],
                }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                }}
              >
                <CheckCheck className="w-4 h-4 text-blue-500" />
              </motion.div>
            </motion.div>

            {/* Efeito de brilho */}
            <motion.div
              className="absolute inset-0"
              animate={{
                scale: [1, 2, 1],
                opacity: [0, 0.8, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: 2,
              }}
            >
              <CheckCheck className="w-4 h-4 text-blue-300" />
            </motion.div>

            {/* Partículas de celebração */}
            <motion.div
              className="absolute -top-1 -right-1"
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1, 0] }}
              transition={{
                duration: 0.6,
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: 3,
              }}
            >
              <div className="w-1 h-1 bg-blue-400 rounded-full" />
            </motion.div>
            <motion.div
              className="absolute -bottom-1 -left-1"
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1, 0] }}
              transition={{
                duration: 0.6,
                delay: 0.2,
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: 3,
              }}
            >
              <div className="w-1 h-1 bg-blue-400 rounded-full" />
            </motion.div>
          </motion.div>
        )
      default:
        return null
    }
  }

  const getStatusText = (status: WhatsAppMessage["status"]) => {
    switch (status) {
      case "sending":
        return "Enviando..."
      case "sent":
        return "Enviado"
      case "delivered":
        return "Entregue"
      case "read":
        return "Lido"
      default:
        return ""
    }
  }

  // Variantes de animação
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 24,
      },
    },
    exit: {
      x: -100,
      opacity: 0,
      transition: {
        duration: 0.2,
      },
    },
  }

  const badgeVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 500,
        damping: 30,
      },
    },
  }

  const progressVariants = {
    hidden: { width: 0 },
    visible: {
      width: `${(completedTasks / totalTasks) * 100}%`,
      transition: {
        duration: 1,
        ease: "easeOut",
      },
    },
  }

  const messageVariants = {
    hidden: { x: 50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 24,
      },
    },
    exit: {
      x: -50,
      opacity: 0,
      transition: {
        duration: 0.2,
      },
    },
  }

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Coluna principal - Todo List */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, type: "spring" }}
          >
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm rounded-3xl">
              <CardHeader className="text-center pb-6">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center justify-center gap-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    >
                      <Sparkles className="w-8 h-8 text-purple-500" />
                    </motion.div>
                    Todo List Moderno
                  </CardTitle>
                  <p className="text-gray-600 mt-2">Organize suas tarefas e compartilhe no WhatsApp</p>
                </motion.div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Adicionar nova tarefa */}
                <motion.div
                  className="flex gap-2"
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  <Input
                    type="text"
                    placeholder="Digite uma nova tarefa..."
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="flex-1 border-2 focus:border-blue-500 transition-all duration-300 focus:scale-[1.02] rounded-2xl"
                  />
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      onClick={addTask}
                      disabled={isAdding}
                      className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition-all duration-200 relative overflow-hidden rounded-2xl"
                    >
                      <AnimatePresence mode="wait">
                        {isAdding ? (
                          <motion.div
                            key="loading"
                            initial={{ opacity: 0, rotate: -180 }}
                            animate={{ opacity: 1, rotate: 0 }}
                            exit={{ opacity: 0, rotate: 180 }}
                            className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
                          />
                        ) : (
                          <motion.div
                            key="plus"
                            initial={{ opacity: 0, rotate: -90 }}
                            animate={{ opacity: 1, rotate: 0 }}
                            exit={{ opacity: 0, rotate: 90 }}
                          >
                            <Plus className="w-4 h-4" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </Button>
                  </motion.div>
                </motion.div>

                {/* Estatísticas */}
                <AnimatePresence>
                  {totalTasks > 0 && (
                    <motion.div
                      className="flex justify-center gap-2 flex-wrap"
                      variants={containerVariants}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                    >
                      <motion.div variants={badgeVariants}>
                        <Badge
                          variant="secondary"
                          className="px-3 py-1 hover:scale-105 transition-transform rounded-full"
                        >
                          📊 Total: {totalTasks}
                        </Badge>
                      </motion.div>
                      <motion.div variants={badgeVariants}>
                        <Badge
                          variant="default"
                          className="px-3 py-1 bg-green-500 hover:scale-105 transition-transform rounded-full"
                        >
                          ✅ Concluídas: {completedTasks}
                        </Badge>
                      </motion.div>
                      <motion.div variants={badgeVariants}>
                        <Badge
                          variant="default"
                          className="px-3 py-1 bg-blue-500 hover:scale-105 transition-transform rounded-full"
                        >
                          👁️ Lidas: {readTasks}
                        </Badge>
                      </motion.div>
                      <motion.div variants={badgeVariants}>
                        <Badge
                          variant="outline"
                          className="px-3 py-1 hover:scale-105 transition-transform rounded-full"
                        >
                          ⏳ Pendentes: {totalTasks - completedTasks}
                        </Badge>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <Separator />

                {/* Lista de tarefas */}
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  <AnimatePresence>
                    {tasks.length === 0 ? (
                      <motion.div
                        className="text-center py-12 text-gray-500"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        <motion.div
                          animate={{
                            rotate: [0, 10, -10, 0],
                            scale: [1, 1.1, 1],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Number.POSITIVE_INFINITY,
                            repeatType: "reverse",
                          }}
                        >
                          <Circle className="w-16 h-16 mx-auto mb-4 opacity-30" />
                        </motion.div>
                        <p className="text-lg">Nenhuma tarefa ainda</p>
                        <p className="text-sm">Adicione uma tarefa para começar!</p>
                      </motion.div>
                    ) : (
                      tasks.map((task, index) => (
                        <motion.div
                          key={task.id}
                          variants={itemVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          layout
                          transition={{ delay: index * 0.1 }}
                          className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all duration-300 cursor-pointer ${
                            task.completed
                              ? "bg-green-50 border-green-200"
                              : task.read
                                ? "bg-blue-50 border-blue-200"
                                : "bg-white border-gray-200 hover:border-blue-300 hover:shadow-md"
                          }`}
                          whileHover={{
                            scale: 1.02,
                            boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                          }}
                        >
                          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                            <Checkbox
                              id={task.id}
                              checked={task.completed}
                              onCheckedChange={() => toggleTask(task.id)}
                              className="data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500 rounded-lg"
                            />
                          </motion.div>
                          <motion.label
                            htmlFor={task.id}
                            className={`flex-1 cursor-pointer transition-all duration-300 ${
                              task.completed
                                ? "line-through text-gray-500"
                                : task.read
                                  ? "text-blue-700 font-medium"
                                  : "text-gray-800 hover:text-blue-600"
                            }`}
                            animate={{
                              opacity: task.completed ? 0.7 : 1,
                              x: task.completed ? 5 : 0,
                            }}
                          >
                            {task.text}
                          </motion.label>
                          <div className="flex items-center gap-1">
                            <AnimatePresence>
                              {task.completed && (
                                <motion.div
                                  initial={{ scale: 0, rotate: -180 }}
                                  animate={{ scale: 1, rotate: 0 }}
                                  exit={{ scale: 0, rotate: 180 }}
                                  transition={{ type: "spring", stiffness: 500 }}
                                >
                                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                                </motion.div>
                              )}
                              {task.read && !task.completed && (
                                <motion.div
                                  initial={{ scale: 0, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  exit={{ scale: 0, opacity: 0 }}
                                >
                                  <Eye className="w-4 h-4 text-blue-500" />
                                </motion.div>
                              )}
                            </AnimatePresence>
                            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => toggleRead(task.id)}
                                className={`${
                                  task.read
                                    ? "text-blue-600 hover:text-blue-800 hover:bg-blue-50"
                                    : "text-gray-400 hover:text-blue-600 hover:bg-blue-50"
                                } transition-all duration-200`}
                                title={task.read ? "Marcar como não lida" : "Marcar como lida"}
                              >
                                <motion.div animate={{ rotate: task.read ? 0 : 180 }} transition={{ duration: 0.3 }}>
                                  {task.read ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                                </motion.div>
                              </Button>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeTask(task.id)}
                                className="text-red-500 hover:text-red-700 hover:bg-red-50 transition-all duration-200"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </motion.div>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </AnimatePresence>
                </div>

                {/* Seção WhatsApp */}
                <AnimatePresence>
                  {tasks.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Separator />
                      <div className="space-y-4">
                        <motion.h3
                          className="text-lg font-semibold text-center text-gray-700"
                          animate={{
                            color: ["#374151", "#059669", "#374151"],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Number.POSITIVE_INFINITY,
                            repeatType: "reverse",
                          }}
                        >
                          Compartilhar no WhatsApp
                        </motion.h3>
                        <div className="flex gap-2">
                          <Input
                            type="tel"
                            placeholder="Número do WhatsApp (opcional)"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            className="flex-1 transition-all duration-300 focus:scale-[1.02] rounded-2xl"
                          />
                          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Button
                              onClick={sendToWhatsApp}
                              disabled={isSending}
                              className="bg-green-500 hover:bg-green-600 transition-all duration-300 relative overflow-hidden rounded-2xl"
                            >
                              <AnimatePresence mode="wait">
                                {isSending ? (
                                  <motion.div
                                    key="sending"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="flex items-center"
                                  >
                                    <Send className="w-4 h-4 mr-2 animate-pulse" />
                                    Enviando...
                                  </motion.div>
                                ) : (
                                  <motion.div
                                    key="send"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="flex items-center"
                                  >
                                    <MessageCircle className="w-4 h-4 mr-2" />
                                    Enviar
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </Button>
                          </motion.div>
                        </div>
                        <p className="text-xs text-gray-500 text-center">
                          Deixe o número em branco para escolher o contato no WhatsApp
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>

          {/* Barra de progresso */}
          <AnimatePresence>
            {totalTasks > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 50 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Card className="mt-4 shadow-lg border-0 bg-white/80 backdrop-blur-sm rounded-3xl">
                  <CardContent className="pt-6">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>Progresso</span>
                        <motion.span
                          key={completedTasks}
                          initial={{ scale: 1.2, color: "#059669" }}
                          animate={{ scale: 1, color: "#4B5563" }}
                          transition={{ duration: 0.3 }}
                        >
                          {Math.round((completedTasks / totalTasks) * 100)}%
                        </motion.span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <motion.div
                          className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full"
                          variants={progressVariants}
                          initial="hidden"
                          animate="visible"
                          style={{
                            boxShadow: "0 0 10px rgba(34, 197, 94, 0.5)",
                          }}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Rodapé */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="mt-6 shadow-lg border-0 bg-white/60 backdrop-blur-sm rounded-3xl">
              <CardContent className="py-4">
                <motion.div
                  className="text-center"
                  animate={{
                    opacity: [0.7, 1, 0.7],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "reverse",
                  }}
                >
                  <p className="text-sm text-gray-600 flex items-center justify-center gap-2">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    >
                      ©
                    </motion.span>
                    2025 -
                    <motion.span
                      className="font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      ProSysTecnologia
                    </motion.span>
                    Desenvolvimento de Sistemas
                  </p>
                  <motion.div
                    className="mt-2 flex items-center justify-center gap-1"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.8, type: "spring", stiffness: 300 }}
                  >
                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 10, -10, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY,
                        repeatDelay: 3,
                      }}
                    >
                      <Sparkles className="w-3 h-3 text-purple-400" />
                    </motion.div>
                    <span className="text-xs text-gray-500">Tecnologia & Inovação</span>
                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, -10, 10, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY,
                        repeatDelay: 3,
                        delay: 0.5,
                      }}
                    >
                      <Sparkles className="w-3 h-3 text-blue-400" />
                    </motion.div>
                  </motion.div>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Coluna lateral - Status WhatsApp */}
        <div className="lg:col-span-1">
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm rounded-3xl h-fit">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-700 flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-green-500" />
                  Status WhatsApp
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Substituir a seção de mensagens WhatsApp por esta versão com animações aprimoradas: */}
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  <AnimatePresence>
                    {whatsappMessages.length === 0 ? (
                      <motion.div
                        className="text-center py-8 text-gray-500"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        <motion.div
                          animate={{
                            rotate: [0, 10, -10, 0],
                            scale: [1, 1.1, 1],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Number.POSITIVE_INFINITY,
                            repeatType: "reverse",
                          }}
                        >
                          <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-30" />
                        </motion.div>
                        <p className="text-sm">Nenhuma mensagem enviada ainda</p>
                      </motion.div>
                    ) : (
                      whatsappMessages.map((message, index) => (
                        <motion.div
                          key={message.id}
                          variants={messageVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          layout
                          className={`p-3 rounded-2xl border transition-all duration-300 ${
                            message.status === "read"
                              ? "bg-blue-50 border-blue-200 shadow-md"
                              : message.status === "delivered"
                                ? "bg-green-50 border-green-200"
                                : message.status === "sent"
                                  ? "bg-gray-50 border-gray-200"
                                  : "bg-yellow-50 border-yellow-200"
                          }`}
                          whileHover={{
                            scale: 1.02,
                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                          }}
                        >
                          {/* Efeito de onda quando lida */}
                          <AnimatePresence>
                            {message.status === "read" && (
                              <motion.div
                                className="absolute inset-0 rounded-2xl"
                                initial={{ scale: 0, opacity: 0.5 }}
                                animate={{ scale: 2, opacity: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 1 }}
                                style={{
                                  background: "radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%)",
                                }}
                              />
                            )}
                          </AnimatePresence>

                          <div className="flex items-center justify-between mb-2 relative z-10">
                            <motion.span
                              className="text-xs text-gray-500"
                              animate={{
                                opacity: message.status === "sending" ? [0.5, 1, 0.5] : 1,
                              }}
                              transition={{
                                duration: 1.5,
                                repeat: message.status === "sending" ? Number.POSITIVE_INFINITY : 0,
                              }}
                            >
                              {message.timestamp.toLocaleTimeString("pt-BR", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </motion.span>

                            <motion.div className="flex items-center gap-1" layout>
                              <motion.div
                                key={message.status}
                                initial={{ scale: 0, x: 20 }}
                                animate={{ scale: 1, x: 0 }}
                                transition={{
                                  type: "spring",
                                  stiffness: 400,
                                  damping: 25,
                                }}
                              >
                                {getStatusIcon(message.status)}
                              </motion.div>

                              <motion.span
                                className={`text-xs transition-colors duration-300 ${
                                  message.status === "read" ? "text-blue-500 font-medium" : "text-gray-500"
                                }`}
                                animate={{
                                  scale: message.status === "read" ? [1, 1.1, 1] : 1,
                                }}
                                transition={{
                                  duration: 0.5,
                                  repeat: message.status === "read" ? 3 : 0,
                                }}
                              >
                                {getStatusText(message.status)}
                              </motion.span>
                            </motion.div>
                          </div>

                          <motion.p
                            className="text-sm text-gray-700 line-clamp-3 relative z-10"
                            animate={{
                              opacity: message.status === "sending" ? [0.7, 1, 0.7] : 1,
                            }}
                            transition={{
                              duration: 2,
                              repeat: message.status === "sending" ? Number.POSITIVE_INFINITY : 0,
                            }}
                          >
                            📝 Lista de tarefas ({totalTasks} itens)
                          </motion.p>

                          {message.phoneNumber && (
                            <motion.p
                              className="text-xs text-gray-500 mt-1 relative z-10"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.2 }}
                            >
                              Para: {message.phoneNumber}
                            </motion.p>
                          )}

                          {/* Indicador de progresso para mensagem sendo enviada */}
                          <AnimatePresence>
                            {message.status === "sending" && (
                              <motion.div
                                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-b-2xl"
                                initial={{ width: 0 }}
                                animate={{ width: "100%" }}
                                exit={{ opacity: 0 }}
                                transition={{
                                  duration: 1.5,
                                  repeat: Number.POSITIVE_INFINITY,
                                  repeatType: "reverse",
                                }}
                              />
                            )}
                          </AnimatePresence>

                          {/* Brilho sutil quando lida */}
                          <AnimatePresence>
                            {message.status === "read" && (
                              <motion.div
                                className="absolute inset-0 rounded-2xl pointer-events-none"
                                initial={{ opacity: 0 }}
                                animate={{
                                  opacity: [0, 0.1, 0],
                                  background: [
                                    "linear-gradient(45deg, transparent, transparent)",
                                    "linear-gradient(45deg, rgba(59, 130, 246, 0.1), transparent, rgba(59, 130, 246, 0.1))",
                                    "linear-gradient(45deg, transparent, transparent)",
                                  ],
                                }}
                                transition={{
                                  duration: 2,
                                  repeat: Number.POSITIVE_INFINITY,
                                  repeatDelay: 1,
                                }}
                              />
                            )}
                          </AnimatePresence>
                        </motion.div>
                      ))
                    )}
                  </AnimatePresence>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
