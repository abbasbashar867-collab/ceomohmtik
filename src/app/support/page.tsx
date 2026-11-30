'use client';

import React, { useState } from 'react';
import { usePlatform } from '@/context/PlatformContext';
import {
  HelpCircle,
  MessageSquare,
  Send,
  AlertTriangle,
  Clock,
  CheckCircle2,
  FileQuestion,
  PlusCircle,
} from 'lucide-react';
import { SupportTicket } from '@/types';

export default function SupportPage() {
  const { state, currentUser, createSupportTicket, replySupportTicket } = usePlatform();

  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(
    state.supportTickets[0]?.id || null
  );
  const [newSubject, setNewSubject] = useState('');
  const [newCategory, setNewCategory] = useState<SupportTicket['category']>('task_issue');
  const [newMessage, setNewMessage] = useState('');
  const [replyText, setReplyText] = useState('');
  const [showNewModal, setShowNewModal] = useState(false);

  const userTickets = currentUser
    ? currentUser.role === 'admin'
      ? state.supportTickets
      : state.supportTickets.filter((t) => t.creatorId === currentUser.id)
    : [];

  const selectedTicket = state.supportTickets.find((t) => t.id === selectedTicketId);

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubject || !newMessage) return;
    createSupportTicket(newSubject, newCategory, newMessage);
    setNewSubject('');
    setNewMessage('');
    setShowNewModal(false);
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicketId || !replyText.trim()) return;
    replySupportTicket(selectedTicketId, replyText);
    setReplyText('');
  };

  return (
    <div className="py-8 bg-slate-50 dark:bg-slate-950 min-h-[calc(100vh-4rem)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">مركز الدعم الفني وتذاكر الشكاوى</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              تواصل مباشرة مع فريق الإدارة وحل مشاكل الحسابات أو المدفوعات أو مراجعة المهام
            </p>
          </div>
          {currentUser && (
            <button
              onClick={() => setShowNewModal(true)}
              className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs flex items-center gap-2 shadow-sm"
            >
              <PlusCircle className="w-4 h-4" />
              <span>فتح تذكرة دعم جديدة</span>
            </button>
          )}
        </div>

        {!currentUser ? (
          <div className="p-12 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <HelpCircle className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="font-bold text-slate-900 dark:text-white">سجّل الدخول لمتابعة تذاكر الدعم والشكاوى</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              يمكنك التواصل مع الدعم الفني أو متابعة حالة طلباتك فور تسجيل الدخول إلى حسابك.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Tickets Sidebar */}
            <div className="md:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
              <div className="flex items-center justify-between px-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                <span className="text-xs font-bold text-slate-400">التذاكر السابقة ({userTickets.length})</span>
              </div>

              {userTickets.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">
                  لا توجد تذاكر دعم مسجلة لديك حالياً.
                </div>
              ) : (
                <div className="space-y-2">
                  {userTickets.map((ticket) => (
                    <button
                      key={ticket.id}
                      onClick={() => setSelectedTicketId(ticket.id)}
                      className={`w-full text-right p-3 rounded-xl border transition-all text-xs space-y-1.5 ${
                        selectedTicketId === ticket.id
                          ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/30'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 dark:text-white truncate max-w-[200px]">
                          {ticket.subject}
                        </span>
                        <span
                          className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                            ticket.status === 'resolved'
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                              : ticket.status === 'in_progress'
                              ? 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                              : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                          }`}
                        >
                          {ticket.status === 'resolved'
                            ? 'تم الحل'
                            : ticket.status === 'in_progress'
                            ? 'قيد المعالجة'
                            : 'مفتوحة'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-slate-400">
                        <span>بواسطة: {ticket.creatorName}</span>
                        <span>{new Date(ticket.createdAt).toLocaleDateString()}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Conversation Window */}
            <div className="md:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col h-[560px]">
              {selectedTicket ? (
                <>
                  {/* Ticket Header */}
                  <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                        {selectedTicket.subject}
                      </h3>
                      <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400">
                        <span>القسم: {selectedTicket.category}</span>
                        <span>•</span>
                        <span>الأولوية: {selectedTicket.priority}</span>
                      </div>
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
                      #{selectedTicket.id}
                    </span>
                  </div>

                  {/* Message Thread */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {selectedTicket.messages.map((msg) => {
                      const isMe = msg.senderId === currentUser.id;
                      return (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${isMe ? 'items-start' : 'items-end'}`}
                        >
                          <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mb-1">
                            <span className="font-bold">{msg.senderName}</span>
                            <span>({msg.senderRole})</span>
                            <span>•</span>
                            <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                          <div
                            className={`p-3 rounded-2xl max-w-[85%] text-xs leading-relaxed ${
                              isMe
                                ? 'bg-brand-600 text-white rounded-br-none'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-bl-none'
                            }`}
                          >
                            {msg.message}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Reply Input */}
                  <form
                    onSubmit={handleSendReply}
                    className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2"
                  >
                    <input
                      type="text"
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="اكتب ردك أو استفسارك هنا..."
                      className="flex-1 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                    <button
                      type="submit"
                      disabled={!replyText.trim()}
                      className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs flex items-center gap-1.5 disabled:opacity-50"
                    >
                      <Send className="w-3.5 h-3.5 rtl:rotate-180" />
                      <span>إرسال</span>
                    </button>
                  </form>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center text-slate-400 text-xs">
                  اختر تذكرة من القائمة لمشاهدة المراسلات
                </div>
              )}
            </div>
          </div>
        )}

        {/* New Ticket Modal */}
        {showNewModal && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">فتح تذكرة دعم فني جديدة</h3>
              <form onSubmit={handleCreateTicket} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    موضوع التذكرة
                  </label>
                  <input
                    type="text"
                    required
                    value={newSubject}
                    onChange={(e) => setNewSubject(e.target.value)}
                    placeholder="مثال: استفسار عن حوالة سحب لم تصل..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white dark:bg-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    تصنيف المشكلة
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as SupportTicket['category'])}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white dark:bg-slate-800"
                  >
                    <option value="payment">المدفوعات والمحافظ المالية (شحن / سحب)</option>
                    <option value="task_issue">مشكلة في تنفيذ أو مراجعة مهمة</option>
                    <option value="dispute">نزاع مالي أو تنفيذي</option>
                    <option value="account">توثيق الحساب والبيانات</option>
                    <option value="technical">مشكلة فنية في الموقع</option>
                    <option value="other">استفسار عام</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    تفاصيل الرسالة
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="اشرح المشكلة بالتفصيل مع ذكر الأرقام المرجعية إن وجدت..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white dark:bg-slate-800"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowNewModal(false)}
                    className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs"
                  >
                    إرسال التذكرة
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
