import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Plus, Trash2, Bell, X } from 'lucide-react';

const CollaborationTool = ({ darkMode }) => {
  const [messages, setMessages] = useState([
    { id: 1, user: 'Alice', text: 'Hey team! How is the project going?', time: '10:30 AM' },
    { id: 2, user: 'Bob', text: 'Great! Just finished the dashboard component.', time: '10:32 AM' },
    { id: 3, user: 'Carol', text: 'Awesome! I will work on the product catalog next.', time: '10:35 AM' },
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [tasks, setTasks] = useState({
    todo: [
      { id: 1, title: 'Design mockups', priority: 'high' },
      { id: 2, title: 'Setup database', priority: 'medium' },
    ],
    inProgress: [
      { id: 3, title: 'Frontend development', priority: 'high' },
    ],
    done: [
      { id: 4, title: 'Project planning', priority: 'low' },
    ],
  });
  const [notifications, setNotifications] = useState([]);
  const [draggedTask, setDraggedTask] = useState(null);

  const addNotification = (message) => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3000);
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        id: Date.now(),
        user: 'You',
        text: newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, message]);
      setNewMessage('');
      addNotification('Message sent successfully!');
    }
  };

  const addTask = (column) => {
    const newTask = {
      id: Date.now(),
      title: `New Task ${tasks[column].length + 1}`,
      priority: 'medium',
    };
    setTasks(prev => ({
      ...prev,
      [column]: [...prev[column], newTask],
    }));
    addNotification('New task created!');
  };

  const deleteTask = (column, taskId) => {
    setTasks(prev => ({
      ...prev,
      [column]: prev[column].filter(task => task.id !== taskId),
    }));
    addNotification('Task deleted!');
  };

  const handleDragStart = (e, task, sourceColumn) => {
    setDraggedTask({ task, sourceColumn });
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, targetColumn) => {
    e.preventDefault();
    if (draggedTask && draggedTask.sourceColumn !== targetColumn) {
      setTasks(prev => ({
        ...prev,
        [draggedTask.sourceColumn]: prev[draggedTask.sourceColumn].filter(
          task => task.id !== draggedTask.task.id
        ),
        [targetColumn]: [...prev[targetColumn], draggedTask.task],
      }));
      addNotification(`Task moved to ${formatColumn(targetColumn)}!`);
    }
    setDraggedTask(null);
  };

  const formatColumn = (col) => {
    return col.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#22c55e';
      default: return '#6b7280';
    }
  };

  return (
    <motion.div 
      className="collaboration-tool"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <AnimatePresence>
        {notifications.map(notification => (
          <motion.div
            key={notification.id}
            className="toast-notification"
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
          >
            <Bell size={18} />
            <span>{notification.message}</span>
            <button onClick={() => setNotifications(prev => prev.filter(n => n.id !== notification.id))}>
              <X size={16} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>

      <div className="collab-grid">
        <motion.div 
          className="chat-section"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="chat-header">
            <MessageSquare size={24} />
            <h3>Team Chat</h3>
          </div>

          <div className="chat-messages">
            {messages.map(message => (
              <motion.div
                key={message.id}
                className={`message ${message.user === 'You' ? 'own' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="message-header">
                  <span className="message-user">{message.user}</span>
                  <span className="message-time">{message.time}</span>
                </div>
                <p className="message-text">{message.text}</p>
              </motion.div>
            ))}
          </div>

          <div className="chat-input">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type a message..."
            />
            <button onClick={handleSendMessage}>Send</button>
          </div>
        </motion.div>

        <motion.div 
          className="kanban-section"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="kanban-header">
            <h3>Task Board</h3>
          </div>

          <div className="kanban-columns">
            {Object.entries(tasks).map(([column, columnTasks]) => (
              <div
                key={column}
                className="kanban-column"
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, column)}
              >
                <div className="column-header">
                  <h4>{formatColumn(column)}</h4>
                  <span className="task-count">{columnTasks.length}</span>
                  <button onClick={() => addTask(column)}>
                    <Plus size={18} />
                  </button>
                </div>

                <div className="column-tasks">
                  <AnimatePresence>
                    {columnTasks.map(task => (
                      <motion.div
                        key={task.id}
                        className="task-card"
                        draggable
                        onDragStart={(e) => handleDragStart(e, task, column)}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className="task-header">
                          <span 
                            className="priority-indicator"
                            style={{ backgroundColor: getPriorityColor(task.priority) }}
                          />
                          <button 
                            className="delete-task"
                            onClick={() => deleteTask(column, task.id)}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <p className="task-title">{task.title}</p>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default CollaborationTool;
