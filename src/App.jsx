import React, { useState, useMemo } from 'react';
import { 
  ChevronLeft, 
  MoreHorizontal, 
  Circle, 
  MapPin, 
  Calendar, 
  Plus, 
  Camera, 
  Wallet, 
  PieChart, 
  Users, 
  ArrowRightLeft, 
  Share2, 
  CheckCircle2,
  Plane,
  Utensils,
  Hotel,
  ShoppingBag,
  AlertCircle,
  Lock,
  X,
  ChevronDown,
  Ticket,
  Image as ImageIcon,
  Edit3,
  Download,
  Eye,
  EyeOff,
  Grid,
  ChevronRight,
  ChevronLeft as ChevronLeftIcon,
  Package,
  FileImage,
  Files,
  DollarSign,
  Search,
  Map as MapIcon,
  Trash2,
  Save,
  RefreshCw,
  PenLine,
  PieChart as PieChartIcon,
} from 'lucide-react';

/**
 * 旅途小账本 - 微信小程序高保真模拟器 (完整功能版)
 * 包含：多旅程、地图搜索、行程编辑、多币种记账、时光穿梭回忆录、高级导出预览
 */

export default function App() {
  const [activeTab, setActiveTab] = useState('report'); 
  const [showAddExpense, setShowAddExpense] = useState(false);
  
  // 回忆录模式开关
  const [showMemoryMode, setShowMemoryMode] = useState(false); 
  
  const [showPersonalBillDetail, setShowPersonalBillDetail] = useState(false);
  const [compositionMode, setCompositionMode] = useState('team');
  const [selectedCategory, setSelectedCategory] = useState(null);

  const [showEditExpense, setShowEditExpense] = useState(false);
  const [editingExpenseItem, setEditingExpenseItem] = useState(null);

  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const [trips, setTrips] = useState([
    { id: 1, name: '东京五日游 🇯🇵', date: '2025.10.01 - 10.05', cover: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=1000' },
    { id: 2, name: '大阪美食之旅 🍱', date: '2025.12.20 - 12.25', cover: 'https://images.unsplash.com/photo-1590559399607-e00a8a9781d6?auto=format&fit=crop&q=80&w=1000' },
  ]);
  const [currentTripId, setCurrentTripId] = useState(1);
  const [showTripSelector, setShowTripSelector] = useState(false);

  const [showMapSearch, setShowMapSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  const [showEditItinerary, setShowEditItinerary] = useState(false);
  const [editingItinerary, setEditingItinerary] = useState(null);

  const [showSaveOptions, setShowSaveOptions] = useState(false);
  
  // 统一的回忆录/导出配置
  const [memoryConfig, setMemoryConfig] = useState({
    version: 'private',  // 'joint' | 'private'
    viewMode: 'timeline', // 'timeline' (长图) | 'daily' (按天)
    showAmount: true, 
  });
  
  const [currentPreviewDay, setCurrentPreviewDay] = useState(0);

  const exchangeRates = { CNY: 1, JPY: 0.048, USD: 7.15, EUR: 7.8 };
  const members = ["宝宝", "小明", "小红"];
  const currentUser = "宝宝"; 
  
  const CATEGORIES = {
    food: { name: '餐饮美食', icon: Utensils, color: '#f97316', bg: 'bg-orange-100', colorCode: '#f97316' },
    transport: { name: '交通出行', icon: Plane, color: '#3b82f6', bg: 'bg-blue-100', colorCode: '#3b82f6' },
    hotel: { name: '酒店住宿', icon: Hotel, color: '#a855f7', bg: 'bg-purple-100', colorCode: '#a855f7' },
    shopping: { name: '购物消费', icon: ShoppingBag, color: '#ec4899', bg: 'bg-pink-100', colorCode: '#ec4899' },
    entertainment: { name: '休闲娱乐', icon: Ticket, color: '#10b981', bg: 'bg-emerald-100', colorCode: '#10b981' },
    other: { name: '其他杂项', icon: Wallet, color: '#6b7280', bg: 'bg-gray-100', colorCode: '#6b7280' }
  };
  
  const [itinerary, setItinerary] = useState([
    { id: 1, tripId: 1, day: 'Day 1', date: '10月1日', time: '10:00', title: '抵达东京成田机场', location: 'Narita Airport', type: 'transport', checked: true, comment: '', commentAuthor: '', images: [], isPrivate: false, isVisibleInMemory: true },
    { id: 2, tripId: 1, day: 'Day 1', date: '10月1日', time: '14:00', title: '浅草寺祈福', location: 'Asakusa', type: 'spot', checked: true, comment: '人真的超级多，但是求到了大吉！开心！', commentAuthor: '宝宝', images: ['https://images.unsplash.com/photo-1583902931473-b21a8d56b0d9?auto=format&fit=crop&q=80&w=200'], isPrivate: false, isVisibleInMemory: true },
    { id: 3, tripId: 1, day: 'Day 1', date: '10月1日', time: '18:00', title: '涩谷Sky看日落', location: 'Shibuya Scramble Square', type: 'spot', checked: false, comment: '', commentAuthor: '', images: [], isPrivate: false, isVisibleInMemory: true },
    { id: 4, tripId: 1, day: 'Day 2', date: '10月2日', time: '09:00', title: '迪士尼乐园', location: 'Tokyo Disneyland', type: 'spot', checked: false, comment: '虽然排队很久，但是烟花太美了😭', commentAuthor: '小红', images: [], isPrivate: false, isVisibleInMemory: true },
    { id: 21, tripId: 2, day: 'Day 1', date: '12月20日', time: '12:00', title: '到达大阪', location: 'Osaka Station', type: 'transport', checked: false, comment: '', commentAuthor: '', images: [], isPrivate: false, isVisibleInMemory: true },
  ]);

  const [expenses, setExpenses] = useState([
    { id: 1, tripId: 1, title: '成田特快', note: '往返车票 x3', amount: 12000, currency: 'JPY', payer: '宝宝', forWhom: ['宝宝', '小明', '小红'], splitType: 'equal', customSplits: {}, category: 'transport', date: '10-01 11:30', isPrivate: false, comment: '', commentAuthor: '', images: [], isVisibleInMemory: true },
    { id: 2, tripId: 1, title: '第一晚居酒屋', note: '包含酒水放題', amount: 15000, currency: 'JPY', payer: '小明', forWhom: ['宝宝', '小明', '小红'], splitType: 'equal', customSplits: {}, category: 'food', date: '10-01 20:00', isPrivate: false, comment: '这家店的梅子酒绝了！一定要二刷！', commentAuthor: '小明', images: ['https://images.unsplash.com/photo-1579619632873-41c615573752?auto=format&fit=crop&q=80&w=200'], isVisibleInMemory: true },
    { id: 3, tripId: 1, title: '7-11便利店', note: '零食、水、早餐', amount: 45, currency: 'CNY', payer: '小红', forWhom: ['小红'], splitType: 'equal', customSplits: {}, category: 'food', date: '10-01 22:00', isPrivate: false, comment: '', commentAuthor: '', images: [], isVisibleInMemory: true },
    { id: 4, tripId: 1, title: 'SK-II 专柜', note: '给妈妈买的礼物', amount: 20000, currency: 'JPY', payer: '宝宝', forWhom: ['宝宝'], splitType: 'equal', customSplits: {}, category: 'shopping', date: '10-02 14:00', isPrivate: true, comment: '给妈妈买的护肤品，偷偷藏起来惊喜。', commentAuthor: '宝宝', images: [], isVisibleInMemory: true },
    { id: 5, tripId: 1, title: '迪士尼乐园', note: '门票 + DPA', amount: 28200, currency: 'JPY', payer: '宝宝', forWhom: ['宝宝', '小明', '小红'], splitType: 'equal', customSplits: {}, category: 'entertainment', date: '10-02 09:00', isPrivate: false, comment: '', commentAuthor: '', images: [], isVisibleInMemory: true },
    { id: 21, tripId: 2, title: '大阪烧', note: '排队好久', amount: 3000, currency: 'JPY', payer: '宝宝', forWhom: ['宝宝', '小明', '小红'], splitType: 'equal', customSplits: {}, category: 'food', date: '12-20 13:00', isPrivate: false, comment: '', commentAuthor: '', images: [], isVisibleInMemory: true },
  ]);

  const [memoryNotes, setMemoryNotes] = useState([
    { id: 901, tripId: 1, date: '10-01', time: '16:00', type: 'note', title: '路边的流浪猫', comment: '在去地铁站的路上遇到一只超可爱的橘猫，一点都不怕人。', commentAuthor: '宝宝', images: ['https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=200'], isPrivate: false, isVisibleInMemory: true }
  ]);

  const [newExpense, setNewExpense] = useState({
    amount: '', currency: 'JPY', title: '', note: '', payer: '宝宝', forWhom: ['宝宝', '小明', '小红'], category: 'food', splitType: 'equal', customSplits: {}, isPrivate: false 
  });

  const [isOcrProcessing, setIsOcrProcessing] = useState(false);
  const [editingItemId, setEditingItemId] = useState(null);
  const [editContent, setEditContent] = useState('');

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ ...toast, show: false }), 2000);
  };

  const currentTrip = trips.find(t => t.id === currentTripId);
  const currentItinerary = useMemo(() => itinerary.filter(i => i.tripId === currentTripId), [itinerary, currentTripId]);
  const currentExpenses = useMemo(() => expenses.filter(e => e.tripId === currentTripId), [expenses, currentTripId]);
  const currentNotes = useMemo(() => memoryNotes.filter(n => n.tripId === currentTripId), [memoryNotes, currentTripId]);

  const getPersonalShare = (item) => {
    const rate = exchangeRates[item.currency];
    let myShare = 0;
    if (item.isPrivate && item.payer === currentUser) {
        myShare = item.amount;
    } else if (!item.isPrivate) {
        if (item.splitType === 'custom') {
            if (item.customSplits && item.customSplits[currentUser]) myShare = Number(item.customSplits[currentUser]);
        } else {
            if (item.forWhom.includes(currentUser)) myShare = item.amount / item.forWhom.length;
        }
    }
    return myShare * rate;
  };

  const totalExpenseCNY = useMemo(() => currentExpenses.reduce((sum, item) => sum + (item.amount * exchangeRates[item.currency]), 0), [currentExpenses]);

  const myPersonalTotalCost = useMemo(() => {
    return currentExpenses.reduce((sum, item) => sum + getPersonalShare(item), 0);
  }, [currentExpenses]);
  
  const myPersonalExpensesList = useMemo(() => {
      return currentExpenses
        .map(item => ({ ...item, myShare: getPersonalShare(item) }))
        .filter(item => item.myShare > 0)
        .sort((a, b) => b.date.localeCompare(a.date));
  }, [currentExpenses]);

  const categoryStats = useMemo(() => {
    const stats = {};
    currentExpenses.forEach(item => {
      let amountCNY = 0;
      if (compositionMode === 'team') {
          if (!item.isPrivate) {
              amountCNY = item.amount * exchangeRates[item.currency];
          }
      } else {
          amountCNY = getPersonalShare(item);
      }
      if (amountCNY > 0) {
        const cat = item.category || 'other';
        if (!stats[cat]) stats[cat] = 0;
        stats[cat] += amountCNY;
      }
    });
    const effectiveTotal = Object.values(stats).reduce((a, b) => a + b, 0);
    return Object.entries(stats).map(([key, value]) => ({
      key, value, percent: effectiveTotal > 0 ? (value / effectiveTotal * 100).toFixed(1) : 0, ...CATEGORIES[key]
    })).sort((a, b) => b.value - a.value);
  }, [currentExpenses, compositionMode, totalExpenseCNY, myPersonalTotalCost]);

  const pieChartGradient = useMemo(() => {
    let gradientString = 'conic-gradient(';
    let currentPercent = 0;
    categoryStats.forEach((cat, index) => {
        const start = currentPercent;
        const end = currentPercent + Number(cat.percent);
        gradientString += `${cat.colorCode} ${start}% ${end}%, `;
        currentPercent = end;
    });
    if (categoryStats.length === 0) return 'conic-gradient(#e5e7eb 0% 100%)';
    return gradientString.slice(0, -2) + ')';
  }, [categoryStats]);

  const settlement = useMemo(() => {
    let balances = {};
    members.forEach(m => balances[m] = 0);
    currentExpenses.forEach(item => {
      if (item.isPrivate) return;
      const rate = exchangeRates[item.currency];
      const amountCNY = item.amount * rate;
      const paidBy = item.payer;
      balances[paidBy] += amountCNY;
      if (item.splitType === 'custom') {
        Object.entries(item.customSplits).forEach(([person, amount]) => { if (amount) balances[person] -= Number(amount) * rate; });
      } else {
        const splitAmong = item.forWhom;
        if (splitAmong.length > 0) splitAmong.forEach(person => { balances[person] -= (amountCNY / splitAmong.length); });
      }
    });
    return balances;
  }, [currentExpenses]);

  const updateTripInfo = (id, key, value) => {
    setTrips(trips.map(t => t.id === id ? { ...t, [key]: value } : t));
  };
  const handleTripCoverChange = () => {
    const newCover = `https://images.unsplash.com/photo-15${Math.floor(Math.random()*1000000)}?auto=format&fit=crop&q=80&w=1000`;
    updateTripInfo(currentTripId, 'cover', newCover);
    showToast('封面已更新');
  };
  const handleTripNameChange = () => {
    const newName = prompt("请输入新的旅程标题:", currentTrip.name);
    if (newName) updateTripInfo(currentTripId, 'name', newName);
  };
  const handleMapSearch = (query) => {
    setSearchQuery(query);
    if (!query) { setSearchResults([]); return; }
    setTimeout(() => {
        const mockResults = [
            { id: 1, name: `${query} (POI)`, address: `东京都中央区 ${query} 1-1-1`, location: 'Tokyo' },
            { id: 2, name: `${query}站`, address: `东京都港区 ${query} 2-2-2`, location: 'Tokyo' },
            { id: 3, name: `Old ${query} Cafe`, address: `东京都新宿区 ${query} 3-3-3`, location: 'Tokyo' },
        ];
        setSearchResults(mockResults);
    }, 300);
  };
  const addItineraryFromMap = (location) => {
    const newPoint = {
        id: Date.now(),
        tripId: currentTripId,
        day: 'New', 
        date: new Date().toLocaleDateString('zh-CN', {month: '2-digit', day: '2-digit'}).replace('/','月') + '日',
        time: new Date().toLocaleTimeString('zh-CN', {hour: '2-digit', minute:'2-digit'}),
        title: location.name,
        location: location.address,
        type: 'spot',
        checked: false,
        comment: '', commentAuthor: '', images: [], isPrivate: false, isVisibleInMemory: true
    };
    setItinerary([...itinerary, newPoint]);
    setShowMapSearch(false);
    setSearchQuery('');
    setSearchResults([]);
    showToast('已添加行程点');
  };
  const handleItineraryClick = (item) => {
    setEditingItinerary(item);
    setShowEditItinerary(true);
  };
  const saveItineraryEdit = () => {
    if (!editingItinerary) return;
    setItinerary(itinerary.map(i => i.id === editingItinerary.id ? editingItinerary : i));
    setShowEditItinerary(false);
    setEditingItinerary(null);
    showToast('行程已更新');
  };
  const deleteItinerary = () => {
    if (!editingItinerary) return;
    if (window.confirm("确定要删除这个行程点吗？")) {
        setItinerary(itinerary.filter(i => i.id !== editingItinerary.id));
        setShowEditItinerary(false);
        setEditingItinerary(null);
        showToast('行程已删除');
    }
  };
  const handleExpenseClick = (item) => {
      setEditingExpenseItem(item);
      setShowEditExpense(true);
  };
  const saveExpenseEdit = () => {
      if (!editingExpenseItem) return;
      setExpenses(expenses.map(e => e.id === editingExpenseItem.id ? editingExpenseItem : e));
      setShowEditExpense(false);
      setEditingExpenseItem(null);
      showToast('账单已更新');
  };
  const deleteExpense = () => {
      if (!editingExpenseItem) return;
      if (window.confirm("确定要删除这笔账单吗？")) {
          setExpenses(expenses.filter(e => e.id !== editingExpenseItem.id));
          setShowEditExpense(false);
          setEditingExpenseItem(null);
          showToast('账单已删除');
      }
  };
  const toggleCheckIn = (id) => {
    setItinerary(itinerary.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };
  const toggleMemoryVisibility = (id, dataType) => {
    if (dataType === 'itinerary') {
        setItinerary(itinerary.map(i => i.id === id ? { ...i, isVisibleInMemory: !i.isVisibleInMemory } : i));
    } else if (dataType === 'expense') {
        setExpenses(expenses.map(e => e.id === id ? { ...e, isVisibleInMemory: !e.isVisibleInMemory } : e));
    } else if (dataType === 'note') {
        setMemoryNotes(memoryNotes.map(n => n.id === id ? { ...n, isVisibleInMemory: !n.isVisibleInMemory } : n));
    }
  };
  const handleAddExpense = () => {
    if (!newExpense.amount || !newExpense.title) return;
    setExpenses([{
      id: Date.now(), tripId: currentTripId, ...newExpense, 
      amount: parseFloat(newExpense.amount),
      date: new Date().toLocaleDateString('zh-CN', {month: '2-digit', day: '2-digit'}) + ' ' + new Date().toLocaleTimeString('zh-CN', {hour: '2-digit', minute:'2-digit'}),
      comment: '', commentAuthor: '', images: [], isVisibleInMemory: true
    }, ...expenses]);
    setShowAddExpense(false);
    setNewExpense({ amount: '', currency: 'JPY', title: '', note: '', payer: '宝宝', forWhom: ['宝宝', '小明', '小红'], category: 'food', splitType: 'equal', customSplits: {}, isPrivate: false });
    showToast('记账成功');
  };
  const simulateOCR = () => {
    setIsOcrProcessing(true);
    setTimeout(() => {
      setNewExpense(prev => ({ ...prev, amount: '8500', currency: 'JPY', title: '叙叙苑烤肉', note: '自动识别 - 套餐A', category: 'food', splitType: 'equal', customSplits: {}, isPrivate: false }));
      setIsOcrProcessing(false);
      showToast('识别成功');
    }, 1500);
  };
  const handlePrivacyToggle = (isEditing = false) => {
      if (isEditing) {
          const nextIsPrivate = !editingExpenseItem.isPrivate;
          setEditingExpenseItem(prev => ({ ...prev, isPrivate: nextIsPrivate, payer: nextIsPrivate ? '宝宝' : prev.payer, forWhom: nextIsPrivate ? ['宝宝'] : prev.forWhom, splitType: nextIsPrivate ? 'equal' : prev.splitType }));
      } else {
        const nextIsPrivate = !newExpense.isPrivate;
        setNewExpense(prev => ({ ...prev, isPrivate: nextIsPrivate, payer: nextIsPrivate ? '宝宝' : prev.payer, forWhom: nextIsPrivate ? ['宝宝'] : prev.forWhom, splitType: nextIsPrivate ? 'equal' : prev.splitType }));
      }
  };
  const toggleMemberSplitHelper = (member, isEditing = false) => {
      const targetState = isEditing ? editingExpenseItem : newExpense;
      const setTargetState = isEditing ? setEditingExpenseItem : setNewExpense;
      let newForWhom = [...targetState.forWhom];
      if (newForWhom.includes(member)) newForWhom = newForWhom.filter(m => m !== member);
      else newForWhom.push(member);
      setTargetState({ ...targetState, forWhom: newForWhom });
  }

  const getTimelineData = (isExporting = false) => {
    const formatSortKey = (dateStr, timeStr) => {
        if(!dateStr || !timeStr) return '00-00 00:00';
        let m, d;
        if (dateStr.includes('月')) {
            const parts = dateStr.replace('日', '').split('月');
            m = parts[0].padStart(2, '0');
            d = parts[1].padStart(2, '0');
        } else {
            const parts = dateStr.split('-');
            m = parts[0].padStart(2, '0');
            d = parts[1].padStart(2, '0');
        }
        return `${m}-${d} ${timeStr}`;
    };
    const formattedItinerary = currentItinerary.filter(item => item.checked).map(item => ({ ...item, uniqueId: `itinerary-${item.id}`, sortKey: formatSortKey(item.date, item.time), displayTime: item.time, displayDate: item.date, dataType: 'itinerary' }));
    const formattedExpenses = currentExpenses.map(item => {
        const [dStr, tStr] = item.date.split(' '); 
        return { ...item, uniqueId: `expense-${item.id}`, sortKey: formatSortKey(dStr, tStr), displayTime: tStr, displayDate: dStr.replace('-', '月') + '日', dataType: 'expense' };
    });
    const formattedNotes = currentNotes.map(item => ({ ...item, uniqueId: `note-${item.id}`, sortKey: formatSortKey(item.date, item.time), displayTime: item.time, displayDate: item.date.replace('-', '月') + '日', dataType: 'note' }));
    let allItems = [...formattedItinerary, ...formattedExpenses, ...formattedNotes];
    if (isExporting || memoryConfig.version === 'joint') {
         if (memoryConfig.version === 'joint') allItems = allItems.filter(item => !item.isPrivate);
    }
    allItems = allItems.filter(item => item.isVisibleInMemory !== false); 
    
    return allItems.sort((a, b) => a.sortKey.localeCompare(b.sortKey));
  };
  
  const memoryTimelineData = useMemo(() => getTimelineData(false), [itinerary, expenses, memoryNotes, memoryConfig.version, currentTripId]);

  const saveMemoryEdit = (id, dataType) => {
    const author = '宝宝';
    if (dataType === 'itinerary') setItinerary(itinerary.map(i => i.id === id ? { ...i, comment: editContent, commentAuthor: author } : i));
    else if (dataType === 'note') setMemoryNotes(memoryNotes.map(n => n.id === id ? { ...n, comment: editContent, commentAuthor: author } : n));
    else if (dataType === 'expense') setExpenses(expenses.map(e => e.id === id ? { ...e, comment: editContent, commentAuthor: author } : e));
    setEditingItemId(null);
    setEditContent('');
    showToast('内容已保存');
  };
  const addImageToItem = (id, dataType) => {
    const randomImage = `https://images.unsplash.com/photo-15${Math.floor(Math.random()*1000000)}?auto=format&fit=crop&q=80&w=200`; 
    if (dataType === 'itinerary') setItinerary(itinerary.map(i => i.id === id ? { ...i, images: [...i.images, randomImage] } : i));
    else if (dataType === 'note') setMemoryNotes(memoryNotes.map(n => n.id === id ? { ...n, images: [...n.images, randomImage] } : n));
    else if (dataType === 'expense') setExpenses(expenses.map(e => e.id === id ? { ...e, images: [...e.images, randomImage] } : e));
  };
  const insertNote = () => {
    const newNote = { id: Date.now(), tripId: currentTripId, date: '10-01', time: '12:00', type: 'note', title: '旅途随感', comment: '点击编辑写下此刻的心情...', commentAuthor: '', images: [], isPrivate: false, isVisibleInMemory: true };
    setMemoryNotes([...memoryNotes, newNote]);
  };

  const handleSimulateSave = (format) => {
    setShowSaveOptions(false); 
    setTimeout(() => {
        showToast(`已保存${format}至系统相册`);
    }, 300);
  };

  const Toast = ({ show, message, type }) => {
    if (!show) return null;
    return (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[100] animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-black/80 backdrop-blur-md text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-2"><div className="bg-[#07c160] rounded-full p-0.5"><CheckCircle2 size={16} className="text-white" strokeWidth={3} /></div><span className="text-sm font-medium">{message}</span></div>
        </div>
    );
  };
  const Capsule = () => (
    <div className="flex items-center bg-white/60 backdrop-blur-md border border-gray-200 rounded-full h-8 px-1 ml-auto mr-4 space-x-2 shadow-sm z-50">
      <div className="px-2 py-1 hover:bg-gray-100 rounded-full cursor-pointer"><MoreHorizontal size={18} className="text-black" /></div>
      <div className="w-[1px] h-4 bg-gray-300"></div>
      <div className="px-2 py-1 hover:bg-gray-100 rounded-full cursor-pointer"><Circle size={16} className="text-black fill-black/0 stroke-[2.5px]" /></div>
    </div>
  );
  const NavBar = ({ title, showBack = false, onBack }) => (
    <div className="h-20 pt-8 bg-white border-b border-gray-100 flex items-center px-4 sticky top-0 z-40 select-none relative">
      {showBack && <div onClick={onBack} className="absolute left-4 p-1 hover:bg-gray-100 rounded-full cursor-pointer z-50"><ChevronLeft size={24} color="#000" /></div>}
      <div className="flex-1 text-center flex items-center justify-center gap-1 font-bold text-[17px] text-gray-900 absolute left-0 right-0 pointer-events-auto cursor-pointer active:opacity-60 transition-opacity" onClick={() => setShowTripSelector(!showTripSelector)}>
        {title || currentTrip.name} {!showBack && <ChevronDown size={14} className={`transition-transform ${showTripSelector ? 'rotate-180' : ''}`} />}
      </div>
      <div className="flex-1 flex justify-end"><Capsule /></div>
      {showTripSelector && !showBack && (
        <>
            <div className="fixed inset-0 top-20 bg-black/20 z-30" onClick={() => setShowTripSelector(false)}></div>
            <div className="absolute top-full left-0 right-0 bg-white shadow-xl z-40 rounded-b-2xl overflow-hidden animate-in slide-in-from-top-2 duration-200">
                <div className="p-2 space-y-1">
                    {trips.map(trip => (
                        <div key={trip.id} onClick={() => { setCurrentTripId(trip.id); setShowTripSelector(false); }} className={`p-3 rounded-xl flex items-center justify-between ${currentTripId === trip.id ? 'bg-[#07c160]/10 text-[#07c160]' : 'hover:bg-gray-50'}`}>
                            <div><div className="font-bold text-sm">{trip.name}</div><div className="text-xs opacity-70">{trip.date}</div></div>
                            {currentTripId === trip.id && <CheckCircle2 size={16} />}
                        </div>
                    ))}
                    <div className="border-t border-gray-100 mt-2 pt-2 pb-1 text-center text-xs text-gray-400 font-medium">+ 创建新旅程</div>
                </div>
            </div>
        </>
      )}
    </div>
  );
  const CategoryIcon = ({ type, className = "" }) => {
    const CatConfig = CATEGORIES[type] || CATEGORIES.other;
    const Icon = CatConfig.icon;
    return <Icon size={18} className={className || CatConfig.color} />;
  };

  const MemoryNode = ({ item, isPreview = false, showAmount = true, theme = 'time-travel' }) => {
    const isEditing = editingItemId === item.id;
    const isHidden = item.isVisibleInMemory === false;
    const opacityClass = !isPreview && isHidden ? 'opacity-50 grayscale' : '';
    const isCyber = theme === 'time-travel';

    // Theme Styles
    const cardClass = isCyber ? 'bg-gray-900/60 backdrop-blur-md border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.5)]' : 'bg-white shadow-sm border border-gray-100';
    const textMainClass = isCyber ? 'text-gray-100' : 'text-gray-800';
    const textSubClass = isCyber ? 'text-gray-400' : 'text-gray-500';
    const timeClass = isCyber ? 'text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.6)] font-mono tracking-wide' : 'text-indigo-500 font-bold';
    const dotClass = isCyber ? 'bg-gray-900 border-cyan-500 shadow-[0_0_10px_rgba(34,211,238,0.8)]' : 'bg-white border-indigo-400';
    const dotInnerClass = isCyber ? 'bg-cyan-400' : 'bg-indigo-400';
    const amountClass = isCyber ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30' : 'bg-orange-50 text-orange-600';
    const commentBg = isCyber ? 'bg-white/5 border border-white/5 text-gray-300' : 'bg-[#fffbf0] text-gray-700';

    return (
      <div className={`relative group ${opacityClass} transition-all duration-300`}>
        {!isPreview && !editingItemId && (
            <div className="h-4 -mt-2 -mb-2 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10 cursor-pointer" onClick={insertNote}>
                <div className={`w-5 h-5 rounded-full flex items-center justify-center shadow-sm border scale-75 hover:scale-100 transition-transform ${isCyber ? 'bg-cyan-900 border-cyan-500 text-cyan-400' : 'bg-indigo-50 border-indigo-100 text-indigo-500'}`}>
                    <Plus size={12} />
                </div>
            </div>
        )}
        <div className="flex gap-4">
           <div className={`relative z-10 w-5 h-5 mt-1 rounded-full border-2 flex items-center justify-center shrink-0 ${dotClass}`}>
             <div className={`w-2 h-2 rounded-full ${dotInnerClass}`}></div>
           </div>
          <div className={`flex-1 p-4 rounded-xl relative overflow-hidden ${cardClass}`}>
            {!isPreview && !isEditing && (
                <button 
                    onClick={(e) => { e.stopPropagation(); toggleMemoryVisibility(item.id, item.dataType); }}
                    className={`absolute top-2 right-2 p-1.5 rounded-full z-20 opacity-0 group-hover:opacity-100 transition-opacity ${isCyber ? 'bg-white/10 hover:bg-white/20 text-gray-300' : 'bg-gray-50 hover:bg-gray-100 text-gray-400'}`}
                >
                    {isHidden ? <EyeOff size={14}/> : <Eye size={14}/>}
                </button>
            )}
            <div className="flex justify-between items-start mb-2 shrink-0 pr-8">
              <div>
                <div className={`text-xs mb-0.5 ${timeClass}`}>{item.displayTime}</div>
                <div className={`text-lg font-bold ${textMainClass}`}>{item.title}</div>
                {item.location && <div className={`text-xs flex items-center mt-1 ${textSubClass}`}><MapPin size={10} className="mr-1"/>{item.location}</div>}
              </div>
              {item.dataType === 'expense' && (
                <div className={`px-2 py-1 rounded-lg text-xs font-bold flex flex-col items-end ${amountClass}`}>
                  {showAmount ? (<span>-{item.amount} {item.currency}</span>) : (<span className="text-[10px] opacity-70 tracking-tight font-normal">消费打卡</span>)}
                  {item.isPrivate && <span className={`text-[9px] px-1 rounded mt-0.5 scale-90 origin-right ${isCyber ? 'bg-white/10 text-gray-400' : 'bg-gray-200 text-gray-500'}`}>私密</span>}
                </div>
              )}
            </div>
            {(item.comment || isEditing) && (
              <div className={`mt-3 p-3 rounded-lg text-sm relative group/edit ${commentBg}`}>
                {isEditing && !isPreview ? (
                  <div className="flex flex-col gap-2">
                    <textarea className={`w-full bg-transparent outline-none resize-none text-sm ${isCyber ? 'text-white placeholder-gray-500' : 'text-gray-700'}`} rows={3} autoFocus value={editContent} onChange={e => setEditContent(e.target.value)} placeholder="写下当下的感受..." />
                    <div className={`flex justify-between items-center pt-2 border-t ${isCyber ? 'border-white/10' : 'border-[#f0eadd]'}`}>
                        <button onClick={() => addImageToItem(item.id, item.dataType)} className={`text-xs flex items-center gap-1 px-2 py-1 rounded transition-colors ${isCyber ? 'text-cyan-400 hover:bg-white/10' : 'text-indigo-500 hover:bg-indigo-50'}`}><ImageIcon size={14}/> 插图</button>
                        <div className="flex gap-2">
                            <button onClick={() => setEditingItemId(null)} className="text-xs text-gray-400 px-2 py-1">取消</button>
                            <button onClick={() => saveMemoryEdit(item.id, item.dataType)} className={`text-xs text-white px-3 py-1 rounded-full flex items-center gap-1 ${isCyber ? 'bg-cyan-600 hover:bg-cyan-500' : 'bg-indigo-500'}`}><Save size={12}/> 保存</button>
                        </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="italic font-serif leading-relaxed">“{item.comment}”{item.commentAuthor && <span className={`text-xs not-italic ml-2 font-sans font-medium ${isCyber ? 'text-cyan-500' : 'text-indigo-400'}`}>@{item.commentAuthor}</span>}</div>
                    {!isPreview && <button onClick={() => { setEditingItemId(item.id); setEditContent(item.comment); }} className={`absolute bottom-2 right-2 opacity-0 group-hover/edit:opacity-100 transition-opacity p-1 rounded ${isCyber ? 'hover:bg-white/10 text-gray-300' : 'hover:bg-black/5 text-gray-400'}`}><Edit3 size={12}/></button>}
                  </>
                )}
              </div>
            )}
            {item.images && item.images.length > 0 && (
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                {item.images.map((img, i) => (<div key={i} className={`w-20 h-20 shrink-0 rounded-lg overflow-hidden border ${isCyber ? 'border-cyan-500/30 shadow-[0_0_10px_rgba(34,211,238,0.2)]' : 'border-gray-100'}`}><img src={img} className="w-full h-full object-cover" /></div>))}
              </div>
            )}
            {!isPreview && !item.comment && !item.images?.length && editingItemId !== item.id && (
              <div onClick={() => { setEditingItemId(item.id); setEditContent(''); }} className={`mt-2 text-xs cursor-pointer transition-colors flex items-center gap-1 border border-dashed rounded-lg p-2 justify-center ${isCyber ? 'text-gray-500 border-white/10 hover:text-cyan-400 hover:border-cyan-500/50' : 'text-gray-300 hover:text-indigo-400 border-gray-200'}`}><Edit3 size={12} /> 添加感想与配图</div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const ExportPreviewOverlay = () => {
    const groupedData = useMemo(() => {
        return exportTimelineData.reduce((acc, item) => {
            const dateKey = item.sortKey.split(' ')[0]; 
            if (!acc[dateKey]) { acc[dateKey] = { date: item.displayDate, items: [] }; }
            acc[dateKey].items.push(item);
            return acc;
        }, {});
    }, [exportTimelineData]);
    const dateKeys = Object.keys(groupedData).sort(); 
    const totalDays = dateKeys.length;
    const safeDayIndex = Math.min(Math.max(0, currentPreviewDay), Math.max(0, totalDays - 1));
    const currentDateKey = dateKeys[safeDayIndex];
    const currentDayData = currentDateKey ? groupedData[currentDateKey] : null;
    return (
        <div className="absolute inset-0 z-[60] bg-white flex flex-col animate-in slide-in-from-bottom duration-300">
            <div className="h-14 border-b border-gray-100 flex items-center justify-between px-4 bg-white shrink-0">
                <button onClick={() => setShowExportPreview(false)} className="text-gray-500 font-medium">取消</button>
                <span className="font-bold text-gray-800">导出预览</span>
                <button onClick={() => setShowSaveOptions(true)} className="text-[#07c160] font-bold">保存</button>
            </div>
            <div className="bg-gray-50 p-4 space-y-4 shrink-0 border-b border-gray-200">
                <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-gray-700 flex items-center gap-1"><Eye size={14}/> 内容版本</span>
                    <div className="bg-white p-1 rounded-lg border border-gray-200 flex text-xs">
                        <button onClick={() => setMemoryConfig({...memoryConfig, version: 'joint'})} className={`px-3 py-1.5 rounded-md transition-all ${memoryConfig.version === 'joint' ? 'bg-indigo-50 text-indigo-600 font-bold shadow-sm' : 'text-gray-500'}`}>共同版</button>
                        <button onClick={() => setMemoryConfig({...memoryConfig, version: 'private'})} className={`px-3 py-1.5 rounded-md transition-all ${memoryConfig.version === 'private' ? 'bg-indigo-50 text-indigo-600 font-bold shadow-sm' : 'text-gray-500'}`}>私人版</button>
                    </div>
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-gray-700 flex items-center gap-1"><Grid size={14}/> 展示方式</span>
                    <div className="bg-white p-1 rounded-lg border border-gray-200 flex text-xs">
                        <button onClick={() => setMemoryConfig({...memoryConfig, viewMode: 'collection'})} className={`px-3 py-1.5 rounded-md transition-all ${memoryConfig.viewMode === 'collection' ? 'bg-indigo-50 text-indigo-600 font-bold shadow-sm' : 'text-gray-500'}`}>集合展示</button>
                        <button onClick={() => setMemoryConfig({...memoryConfig, viewMode: 'daily'})} className={`px-3 py-1.5 rounded-md transition-all ${memoryConfig.viewMode === 'daily' ? 'bg-indigo-50 text-indigo-600 font-bold shadow-sm' : 'text-gray-500'}`}>按天展示</button>
                    </div>
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-gray-700 flex items-center gap-1"><DollarSign size={14}/> 金额显示</span>
                    <div className="bg-white p-1 rounded-lg border border-gray-200 flex text-xs">
                        <button onClick={() => setMemoryConfig({...memoryConfig, showAmount: true})} className={`px-3 py-1.5 rounded-md transition-all ${memoryConfig.showAmount ? 'bg-indigo-50 text-indigo-600 font-bold shadow-sm' : 'text-gray-500'}`}>显示</button>
                        <button onClick={() => setMemoryConfig({...memoryConfig, showAmount: false})} className={`px-3 py-1.5 rounded-md transition-all ${!memoryConfig.showAmount ? 'bg-indigo-50 text-indigo-600 font-bold shadow-sm' : 'text-gray-500'}`}>隐藏</button>
                    </div>
                </div>
            </div>
            <div className="flex-1 bg-gray-200 overflow-hidden flex justify-center p-6 relative">
                {memoryConfig.viewMode === 'daily' && currentDayData && (
                    <div className="flex items-center w-full max-w-sm gap-2">
                        <button onClick={() => setCurrentPreviewDay(Math.max(0, currentPreviewDay - 1))} className={`p-2 rounded-full bg-white/80 shadow-sm ${currentPreviewDay === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-white text-gray-700'}`}><ChevronLeftIcon size={24} /></button>
                        <div className="flex-1 bg-gray-50 h-full p-4 transition-all duration-300 shadow-xl overflow-y-auto rounded-xl border border-gray-300">
                             <div className="text-center mb-6 pb-4 border-b border-gray-200">
                                 <div className="text-xs font-bold text-indigo-400 tracking-wider">DAY {safeDayIndex + 1}</div>
                                 <div className="text-xl font-bold text-gray-800">{currentDayData.date}</div>
                             </div>
                             <div className="pl-4 border-l-2 border-gray-300 space-y-8">
                                {currentDayData.items.map((item) => <MemoryNode key={item.uniqueId} item={item} isPreview={true} showAmount={memoryConfig.showAmount} />)}
                             </div>
                             <div className="mt-8 text-center text-xs text-gray-400 font-serif italic">Page {safeDayIndex + 1} of {totalDays}</div>
                        </div>
                        <button onClick={() => setCurrentPreviewDay(Math.min(totalDays - 1, currentPreviewDay + 1))} className={`p-2 rounded-full bg-white/80 shadow-sm ${currentPreviewDay === totalDays - 1 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-white text-gray-700'}`}><ChevronRight size={24} /></button>
                    </div>
                )}
                {memoryConfig.viewMode === 'timeline' && (
                    <div className="w-full max-w-sm bg-gray-50 h-full p-4 transition-all duration-300 shadow-xl overflow-y-auto rounded-xl">
                        <div className="mb-6 relative rounded-lg overflow-hidden shadow-sm aspect-[16/9]">
                            <img src={currentTrip.cover} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-4 text-white">
                                <h1 className="text-xl font-bold font-serif">{currentTrip.name.split(' ')[0]}</h1>
                                <p className="text-xs opacity-90">{currentTrip.date}</p>
                                {memoryConfig.version === 'joint' && <span className="absolute top-2 right-2 text-[10px] bg-white/20 px-2 py-0.5 rounded backdrop-blur">共同版</span>}
                            </div>
                        </div>
                        <div className="pl-4 border-l-2 border-gray-300 space-y-8">
                            {dateKeys.map(dateKey => (
                                <div key={dateKey}>
                                    <div className="font-bold text-gray-400 text-xs mb-4 mt-2 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-gray-300"></div>{groupedData[dateKey].date}</div>
                                    {groupedData[dateKey].items.map((item) => <MemoryNode key={item.uniqueId} item={item} isPreview={true} showAmount={memoryConfig.showAmount} />)}
                                </div>
                            ))}
                        </div>
                        <div className="text-center text-gray-400 text-xs py-8 font-serif italic border-t border-gray-200 mt-8 pt-4">The End • Created by 旅途小账本</div>
                    </div>
                )}
            </div>
            {showSaveOptions && (
               <div className="absolute inset-0 z-[70] bg-black/50 flex items-end animate-in fade-in duration-200">
                    <div className="w-full bg-white rounded-t-2xl p-6 animate-in slide-in-from-bottom duration-300 space-y-4">
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="font-bold text-lg text-gray-800">选择保存格式</h3>
                            <button onClick={() => setShowSaveOptions(false)} className="p-1 bg-gray-100 rounded-full"><X size={18} className="text-gray-500"/></button>
                        </div>
                        <button className="w-full bg-gray-50 p-4 rounded-xl flex items-center gap-4 hover:bg-gray-100"><div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center"><Files size={20} /></div><div className="flex-1"><div className="font-bold text-gray-800">每日卡片 (多图)</div><div className="text-xs text-gray-500">适合发朋友圈九宫格</div></div></button>
                        <button className="w-full bg-gray-50 p-4 rounded-xl flex items-center gap-4 hover:bg-gray-100"><div className="w-10 h-10 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center"><FileImage size={20} /></div><div className="flex-1"><div className="font-bold text-gray-800">完整长图</div><div className="text-xs text-gray-500">适合收藏</div></div></button>
                        <button className="w-full bg-gray-50 p-4 rounded-xl flex items-center gap-4 hover:bg-gray-100"><div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center"><Package size={20} /></div><div className="flex-1"><div className="font-bold text-gray-800">我全都要 (ZIP)</div><div className="text-xs text-gray-500">打包下载所有格式</div></div></button>
                    </div>
               </div>
            )}
        </div>
    );
  }

  // --- Itinerary Page (With Map Search) ---
  const ItineraryPage = () => (
    <div className="flex flex-col h-full bg-[#f7f7f7]">
      <NavBar title={currentTrip.name.split(' ')[0]} />
      <div className="relative h-48 bg-gray-800 overflow-hidden shrink-0 group">
        <img src={currentTrip.cover} className="w-full h-full object-cover opacity-80" />
        {/* 编辑封面按钮 */}
        <div className="absolute top-4 right-4 bg-black/30 p-2 rounded-full backdrop-blur-sm cursor-pointer hover:bg-black/50 transition-colors z-20" onClick={handleTripCoverChange}>
            <RefreshCw size={16} className="text-white"/>
        </div>
        <div className="absolute bottom-4 left-4 text-white z-10">
          <h1 
            className="text-2xl font-bold flex items-center gap-2 cursor-pointer hover:underline decoration-white/50 underline-offset-4"
            onClick={handleTripNameChange}
          >
            {currentTrip.name} <PenLine size={16} className="opacity-70"/>
          </h1>
          <div className="flex items-center text-sm opacity-90 mt-1">
            <Calendar size={14} className="mr-1" /> {currentTrip.date}
            <Users size={14} className="ml-3 mr-1" /> 3人同行
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-20">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-gray-700">行程规划</h3>
          <button className="text-[#07c160] text-sm font-medium flex items-center bg-[#07c160]/10 px-3 py-1 rounded-full">
            <Share2 size={14} className="mr-1" /> 邀请好友
          </button>
        </div>

        <div className="space-y-6 pl-2">
          {currentItinerary.map((item, index) => (
            <div key={item.id} className="relative flex gap-4">
              {index !== currentItinerary.length - 1 && (
                <div className="absolute left-[9px] top-8 bottom-[-24px] w-[2px] bg-gray-200"></div>
              )}
              {/* 打卡圈 (独立点击) */}
              <div 
                className={`mt-1 w-5 h-5 rounded-full border-2 z-10 bg-white flex items-center justify-center shrink-0 cursor-pointer ${item.checked ? 'border-[#07c160]' : 'border-gray-300'}`} 
                onClick={(e) => { e.stopPropagation(); toggleCheckIn(item.id); }}
              >
                {item.checked && <div className="w-2.5 h-2.5 rounded-full bg-[#07c160]" />}
              </div>
              
              {/* 卡片内容 (点击编辑) */}
              <div 
                className="flex-1 bg-white p-3 rounded-xl shadow-sm border border-gray-50 active:scale-[0.99] transition-transform cursor-pointer" 
                onClick={() => handleItineraryClick(item)}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-bold text-gray-800">{item.title}</div>
                    <div className="text-xs text-gray-400 mt-1 flex items-center"><MapPin size={12} className="mr-1" /> {item.location}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-blue-600">{item.time}</div>
                    <div className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded mt-1 inline-block">{item.day}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          <button 
            onClick={() => setShowMapSearch(true)}
            className="w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-400 font-medium flex items-center justify-center hover:bg-gray-50 transition-colors"
          >
            <Plus size={20} className="mr-2" /> 地图搜索添加行程
          </button>
        </div>
      </div>

      {/* 地图搜索全屏弹窗 */}
      {showMapSearch && (
        <div className="absolute inset-0 z-50 bg-[#f7f7f7] flex flex-col animate-in slide-in-from-right duration-300">
            <div className="bg-white p-4 flex gap-3 items-center shadow-sm z-10">
                <div className="flex-1 bg-gray-100 rounded-full flex items-center px-4 h-10">
                    <Search size={18} className="text-gray-400 mr-2"/>
                    <input className="flex-1 bg-transparent outline-none text-sm" placeholder="搜索地点 (如: 浅草寺)" autoFocus value={searchQuery} onChange={(e) => handleMapSearch(e.target.value)} />
                </div>
                <button onClick={() => setShowMapSearch(false)} className="text-gray-600 text-sm font-medium">取消</button>
            </div>
            <div className="flex-1 relative bg-gray-200 overflow-hidden">
                <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-10 pointer-events-none">{[...Array(36)].map((_,i) => <div key={i} className="border border-gray-400"></div>)}</div>
                <div className="absolute inset-0 flex items-center justify-center text-gray-400 pointer-events-none flex-col gap-2"><MapIcon size={48} className="opacity-20"/><span className="text-xs opacity-50">MAP VIEW SIMULATION</span></div>
                {searchResults.length > 0 && (
                    <div className="absolute top-4 left-4 right-4 bg-white rounded-xl shadow-lg overflow-hidden animate-in fade-in slide-in-from-top-4 duration-200">
                        {searchResults.map(result => (
                            <div key={result.id} onClick={() => addItineraryFromMap(result)} className="p-4 border-b border-gray-50 active:bg-gray-50 flex gap-3 cursor-pointer last:border-0">
                                <div className="mt-1 w-8 h-8 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 shrink-0"><MapPin size={16} /></div>
                                <div><div className="font-bold text-gray-800">{result.name}</div><div className="text-xs text-gray-500 mt-0.5">{result.address}</div></div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
      )}

      {/* 行程编辑弹窗 */}
      {showEditItinerary && editingItinerary && (
        <div className="absolute inset-0 z-50 bg-black/50 flex flex-col justify-end animate-in fade-in duration-200">
            <div className="bg-white rounded-t-2xl p-4 animate-in slide-in-from-bottom duration-300">
                <div className="flex justify-between items-center mb-6">
                    <span className="text-gray-500 text-sm" onClick={() => setShowEditItinerary(false)}>取消</span>
                    <span className="font-bold text-lg">编辑行程</span>
                    <button onClick={saveItineraryEdit} className="bg-[#07c160] text-white px-4 py-1.5 rounded-lg text-sm font-medium">完成</button>
                </div>
                <div className="space-y-4">
                    <div>
                        <div className="text-xs text-gray-500 mb-1">行程名称</div>
                        <input className="w-full bg-gray-50 p-3 rounded-xl outline-none" value={editingItinerary.title} onChange={e => setEditingItinerary({...editingItinerary, title: e.target.value})} />
                    </div>
                    <div className="flex gap-3">
                        <div className="flex-1">
                            <div className="text-xs text-gray-500 mb-1">日期</div>
                            <input className="w-full bg-gray-50 p-3 rounded-xl outline-none" value={editingItinerary.date} onChange={e => setEditingItinerary({...editingItinerary, date: e.target.value})} />
                        </div>
                        <div className="flex-1">
                            <div className="text-xs text-gray-500 mb-1">时间</div>
                            <input className="w-full bg-gray-50 p-3 rounded-xl outline-none" value={editingItinerary.time} onChange={e => setEditingItinerary({...editingItinerary, time: e.target.value})} />
                        </div>
                    </div>
                    <div>
                        <div className="text-xs text-gray-500 mb-1">地点</div>
                        <div className="flex items-center bg-gray-50 p-3 rounded-xl text-gray-600">
                            <MapPin size={16} className="mr-2 opacity-50"/>
                            <input className="flex-1 bg-transparent outline-none" value={editingItinerary.location} onChange={e => setEditingItinerary({...editingItinerary, location: e.target.value})} />
                        </div>
                    </div>
                    <button onClick={deleteItinerary} className="w-full mt-4 py-3 text-red-500 font-medium bg-red-50 rounded-xl flex items-center justify-center gap-2">
                        <Trash2 size={18} /> 删除此行程
                    </button>
                </div>
                <div className="h-8"></div>
            </div>
        </div>
      )}
    </div>
  );

  // --- Expenses Page Component (Restored) ---
  const ExpensesPage = () => (
    <div className="flex flex-col h-full bg-[#f7f7f7]">
      <NavBar title={currentTrip.name.split(' ')[0]} />
      <div className="bg-[#07c160] p-4 pb-8 text-white">
        <div className="text-xs opacity-80 mb-1">当前总支出 (CNY)</div>
        <div className="text-3xl font-bold">¥ {totalExpenseCNY.toFixed(2)}</div>
        <div className="flex gap-4 mt-4 text-xs opacity-90">
          <div className="bg-white/20 px-3 py-1 rounded-full">🇯🇵 汇率: {exchangeRates.JPY}</div>
          <div className="bg-white/20 px-3 py-1 rounded-full">🇺🇸 汇率: {exchangeRates.USD}</div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 pb-20 -mt-4">
        <div className="bg-white rounded-xl shadow-sm min-h-[200px] overflow-hidden">
          {currentExpenses.length === 0 ? (<div className="text-center py-12 text-gray-400 text-sm">当前旅程暂无账单</div>) : (
            currentExpenses.map((item, idx) => (
                <div 
                    key={item.id} 
                    onClick={() => handleExpenseClick(item)}
                    className={`p-4 flex items-center justify-between cursor-pointer active:bg-gray-50 transition-colors ${idx !== currentExpenses.length -1 ? 'border-b border-gray-50' : ''}`}
                >
                <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${item.isPrivate ? 'bg-gray-100' : 'bg-gray-50'}`}>
                    {item.isPrivate ? <Lock size={18} className="text-gray-400" /> : <CategoryIcon type={item.category} />}
                    </div>
                    <div>
                    <div className="flex items-center gap-1">
                        <div className={`font-medium ${item.isPrivate ? 'text-gray-500' : 'text-gray-900'}`}>{item.title}</div>
                        {item.isPrivate && <span className="text-[10px] bg-gray-100 text-gray-400 px-1 rounded">私密</span>}
                    </div>
                    {item.note && <div className="text-xs text-gray-500">{item.note}</div>}
                    <div className="text-[10px] text-gray-400 mt-0.5">{item.payer} 付款 • {item.forWhom.length}人分摊</div>
                    </div>
                </div>
                <div className="text-right">
                    <div className={`font-bold ${item.isPrivate ? 'text-gray-400' : 'text-gray-900'}`}>{item.currency === 'CNY' ? '¥' : item.currency === 'JPY' ? 'JP¥' : '$'} {item.amount}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{item.date.split(' ')[0]}</div>
                </div>
                </div>
            ))
          )}
          <div className="p-4 text-center text-xs text-gray-400">没有更多记录了</div>
        </div>
      </div>
      <div className="absolute bottom-24 right-4 z-30">
        <button onClick={() => setShowAddExpense(true)} className="bg-[#07c160] text-white p-4 rounded-full shadow-lg hover:bg-[#06ad56] active:scale-95 transition-all flex items-center gap-2"><Plus size={24} /><span className="font-medium pr-1">记一笔</span></button>
      </div>

      {/* 记账/编辑弹窗 (复用) */}
      {(showAddExpense || showEditExpense) && (
        <div className="absolute inset-0 bg-black/50 z-50 flex flex-col justify-end animate-in fade-in duration-200">
          <div className="bg-white rounded-t-2xl p-4 animate-in slide-in-from-bottom duration-300 max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <span className="text-gray-500 text-sm" onClick={() => { setShowAddExpense(false); setShowEditExpense(false); }}>取消</span>
              <span className="font-bold text-lg flex items-center gap-1">
                 {showEditExpense ? '编辑账单' : '记一笔'} 
                 {!showEditExpense && <span className="text-xs font-normal text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">至: {currentTrip.name.split(' ')[0]}</span>}
              </span>
              <button 
                onClick={showEditExpense ? saveExpenseEdit : handleAddExpense}
                className="bg-[#07c160] text-white px-4 py-1.5 rounded-lg text-sm font-medium"
              >
                保存
              </button>
            </div>
            
            {/* Delete button for edit mode */}
            {showEditExpense && (
                <div onClick={deleteExpense} className="mb-4 text-center text-red-500 text-sm font-medium p-2 bg-red-50 rounded-xl cursor-pointer">
                    删除此账单
                </div>
            )}

            {!showEditExpense && (
                <div onClick={simulateOCR} className="mb-6 bg-blue-50 border border-blue-100 rounded-xl p-3 flex items-center justify-center text-blue-600 gap-2 active:bg-blue-100 transition-colors cursor-pointer">
                {isOcrProcessing ? <span className="animate-pulse">正在识别票据中...</span> : <><Camera size={20} /><span className="text-sm font-medium">拍照智能识别发票</span></>}
                </div>
            )}
            
            {/* Form Fields (Dynamic State Source) */}
            {(() => {
               // Determine which state to use
               const targetState = showEditExpense ? editingExpenseItem : newExpense;
               const setTargetState = showEditExpense ? setEditingExpenseItem : setNewExpense;
               
               return (
                <div className="space-y-4">
                <div className="flex gap-2">
                    <select className="bg-gray-100 p-3 rounded-xl font-bold text-gray-700 outline-none" value={targetState.currency} onChange={e => setTargetState({...targetState, currency: e.target.value})}>
                    <option value="CNY">¥ CNY</option>
                    <option value="JPY">¥ JPY</option>
                    <option value="USD">$ USD</option>
                    </select>
                    <input type="number" placeholder="0.00" className="flex-1 bg-gray-100 p-3 rounded-xl text-xl font-bold outline-none" value={targetState.amount} onChange={e => setTargetState({...targetState, amount: e.target.value})} />
                </div>
                <input type="text" placeholder="商家/主标题 (如: 7-Eleven)" className="w-full border-b border-gray-100 p-3 outline-none text-base font-medium" value={targetState.title} onChange={e => setTargetState({...targetState, title: e.target.value})} />
                <input type="text" placeholder="备注/明细 (如: 水、零食)" className="w-full border-b border-gray-100 p-3 outline-none text-sm text-gray-600" value={targetState.note} onChange={e => setTargetState({...targetState, note: e.target.value})} />
                
                {/* Category Selection */}
                <div className="py-2 border-b border-gray-100">
                    <span className="text-gray-500 text-sm block mb-2">分类</span>
                    <div className="flex gap-4 overflow-x-auto pb-2">
                    {Object.entries(CATEGORIES).map(([key, config]) => (
                        <div key={key} onClick={() => setTargetState({...targetState, category: key})} className={`flex flex-col items-center gap-1 min-w-[50px] cursor-pointer ${targetState.category === key ? 'opacity-100' : 'opacity-50'}`}>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${config.bg}`}><config.icon size={18} style={{color: config.color}} /></div>
                        <span className="text-[10px]">{config.name}</span>
                        </div>
                    ))}
                    </div>
                </div>

                {/* Privacy Toggle */}
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                    <span className="text-gray-500">同步到行程圈</span>
                    <div className="flex items-center gap-2 cursor-pointer" onClick={() => handlePrivacyToggle(showEditExpense)}>
                        <span className={`text-xs ${targetState.isPrivate ? 'text-gray-400' : 'text-[#07c160]'}`}>{targetState.isPrivate ? '仅自己可见' : '所有成员可见'}</span>
                        <div className={`w-11 h-6 rounded-full transition-colors relative ${!targetState.isPrivate ? 'bg-[#07c160]' : 'bg-gray-200'}`}><div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-200 ${!targetState.isPrivate ? 'left-[22px]' : 'left-0.5'}`}></div></div>
                    </div>
                </div>

                {/* Payer Selection */}
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-500">谁付的</span>
                    <div className="flex gap-2">
                    {targetState.isPrivate ? (<button className="px-3 py-1 rounded-full text-xs bg-gray-800 text-white">宝宝</button>) : (members.map(m => (<button key={m} onClick={() => setTargetState({...targetState, payer: m})} className={`px-3 py-1 rounded-full text-xs transition-colors ${targetState.payer === m ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-500'}`}>{m}</button>)))}
                    </div>
                </div>

                {/* Split Selection */}
                <div className="pt-2">
                    <div className="flex justify-between items-center mb-3">
                    <span className="text-gray-500">分给谁</span>
                    <div className="flex bg-gray-100 rounded-lg p-0.5">
                        <button onClick={() => setTargetState({...targetState, splitType: 'equal'})} className={`px-3 py-1 text-xs rounded-md transition-all ${targetState.splitType === 'equal' ? 'bg-white shadow-sm text-gray-900 font-medium' : 'text-gray-400'}`} disabled={targetState.isPrivate}>平均分摊</button>
                        <button onClick={() => setTargetState({...targetState, splitType: 'custom'})} className={`px-3 py-1 text-xs rounded-md transition-all ${targetState.splitType === 'custom' ? 'bg-white shadow-sm text-gray-900 font-medium' : 'text-gray-400'} ${targetState.isPrivate ? 'opacity-50 cursor-not-allowed' : ''}`} disabled={targetState.isPrivate}>按人填入</button>
                    </div>
                    </div>
                    {targetState.splitType === 'equal' && (<div className="flex flex-wrap gap-2 mb-4">{members.map(m => (<button key={m} onClick={() => !targetState.isPrivate && toggleMemberSplitHelper(m, showEditExpense)} className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs transition-colors border ${targetState.forWhom.includes(m) ? 'bg-green-50 border-[#07c160] text-[#07c160]' : 'bg-white border-gray-200 text-gray-400'} ${targetState.isPrivate ? 'cursor-default' : 'cursor-pointer'}`}>{targetState.forWhom.includes(m) && <CheckCircle2 size={12} />}{m}</button>))}</div>)}
                    {/* Simplified custom split for brevity in edit mode */}
                    {targetState.splitType === 'custom' && (
                         <div className="text-center text-xs text-gray-400 py-2">（自定义分摊明细编辑暂略）</div>
                    )}
                </div>
               </div>
               );
            })()}
            
            <div className="h-20"></div>
          </div>
        </div>
      )}
    </div>
  );

  // --- Report Page Component ---
  const ReportPage = () => {
    if (showMemoryMode) {
        return (
            <div className="flex flex-col h-full bg-[#f9f9f9]">
                {showExportPreview && <ExportPreviewOverlay />}
                <div className="bg-white shadow-sm sticky top-0 z-40">
                    <NavBar title="旅行回忆录" showBack={true} onBack={() => setShowMemoryMode(false)} />
                    <div className="px-4 pb-3 flex justify-between items-center bg-white">
                        <div className="text-xs text-gray-500">已生成 {timelineData.length} 个回忆节点</div>
                        <button onClick={() => setShowExportPreview(true)} className="text-xs bg-gray-900 text-white px-3 py-1.5 rounded-full flex items-center gap-1 active:scale-95 transition-transform"><Download size={12} /> 保存/预览</button>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto p-4 pb-20 relative">
                    {/* 回忆录顶部封面 */}
                    <div className="mb-8 relative rounded-2xl overflow-hidden shadow-lg aspect-[16/9] group cursor-pointer">
                        <img src={currentTrip.cover} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6 text-white">
                            <h1 className="text-2xl font-bold font-serif">{currentTrip.name.split(' ')[0]}</h1>
                            <p className="text-sm opacity-90">{currentTrip.date}</p>
                        </div>
                        {/* 编辑封面按钮 */}
                        <div className="absolute top-4 right-4 bg-black/30 p-2 rounded-full backdrop-blur-sm cursor-pointer hover:bg-black/50 transition-colors z-20" onClick={(e) => { e.stopPropagation(); handleTripCoverChange(); }}>
                            <RefreshCw size={16} className="text-white"/>
                        </div>
                        {/* 编辑标题 */}
                        <div className="absolute bottom-4 right-4 bg-black/30 p-2 rounded-full backdrop-blur-sm cursor-pointer hover:bg-black/50 transition-colors z-20" onClick={(e) => { e.stopPropagation(); handleTripNameChange(); }}>
                            <PenLine size={16} className="text-white"/>
                        </div>
                    </div>
                    <div className="relative pl-4 space-y-8">
                        <div className="absolute left-[23px] top-0 bottom-0 w-[2px] bg-gray-200"></div>
                        {timelineData.map((item) => <MemoryNode key={item.uniqueId} item={item} />)}
                        <div className="pl-12 text-center text-gray-400 text-sm pb-8 font-serif italic">The End of The Journey</div>
                    </div>
                </div>
            </div>
        );
    }

    return (
      <div className="flex flex-col h-full bg-[#f7f7f7]">
        <NavBar title="旅行简报" />
        <div className="flex-1 overflow-y-auto p-4 pb-20 space-y-4">
          
          {/* 1. 旅行手账入口 (置顶) - 使用背景图 */}
          <div className="relative rounded-xl overflow-hidden shadow-lg group cursor-pointer" onClick={() => setShowMemoryMode(true)}>
             <img src={currentTrip.cover} className="absolute inset-0 w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105" />
             <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/80 to-purple-900/40"></div>
             <div className="relative z-10 p-6 text-white flex flex-col items-center text-center">
                 <div className="bg-white/20 p-3 rounded-full backdrop-blur-md mb-3 border border-white/20 shadow-inner">
                    <Camera size={24} className="text-white" />
                 </div>
                 <h2 className="text-xl font-bold font-serif mb-1">制作精美旅行手账</h2>
                 <p className="text-xs text-indigo-100 opacity-90">生成 Timeline 长图 • 分享美好回忆</p>
             </div>
          </div>

          {/* 2. 我的专属账单 (白色卡片) */}
          <div 
             className="bg-white rounded-xl shadow-sm p-5 border border-gray-100 active:scale-[0.99] transition-transform cursor-pointer group"
             onClick={() => setShowPersonalBillDetail(true)}
          >
             <div className="flex justify-between items-center mb-3">
                <h3 className="font-bold text-gray-800 flex items-center gap-2"><Lock size={16} className="text-indigo-500" />我的专属账单</h3>
                <div className="flex items-center gap-1">
                    <span className="text-[10px] bg-gray-100 text-gray-400 px-2 py-0.5 rounded-full">仅自己可见</span>
                    <ChevronRight size={16} className="text-gray-300 group-hover:text-gray-500 group-hover:translate-x-1 transition-all"/>
                </div>
             </div>
             <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-bold text-gray-900">¥ {myPersonalTotalCost.toFixed(2)}</span>
             </div>
             <div className="text-xs text-gray-400 leading-relaxed">
                包含个人私账及公摊份额
             </div>
          </div>

          {/* 3. 费用结算 */}
          <div className="bg-white rounded-xl shadow-sm p-5">
            <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-4"><ArrowRightLeft size={18} className="text-[#07c160]" />费用结算</h3>
             <div className="space-y-3">
            {members.map(m => {
              const balance = settlement[m];
              if (Math.abs(balance) < 0.1) return null;
              const isReceiving = balance > 0;
              return (
                <div key={m} className="flex justify-between items-center text-sm border-b border-gray-50 pb-2 last:border-0">
                  <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs text-gray-500">{m[0]}</div><span>{m}</span></div>
                  <div className={`font-bold ${isReceiving ? 'text-[#07c160]' : 'text-red-500'}`}>{isReceiving ? `应收 ¥${balance.toFixed(1)}` : `应付 ¥${Math.abs(balance).toFixed(1)}`}</div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 pt-3 border-t border-gray-100 text-center"><button className="text-[#07c160] text-sm font-medium">发送账单给好友</button></div>
          </div>
          
           {/* 4. 消费构成 (饼图 + 列表 + 切换) */}
           <div className="bg-white p-5 rounded-xl shadow-sm">
             <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-gray-800 flex items-center gap-2"><PieChartIcon size={18} className="text-blue-500"/> 消费构成</h3>
                <div className="flex bg-gray-100 rounded-lg p-0.5 text-xs font-medium">
                    <button 
                        onClick={() => setCompositionMode('team')}
                        className={`px-3 py-1 rounded-md transition-all ${compositionMode === 'team' ? 'bg-white shadow text-gray-800' : 'text-gray-400'}`}
                    >
                        团队
                    </button>
                    <button 
                        onClick={() => setCompositionMode('personal')}
                        className={`px-3 py-1 rounded-md transition-all ${compositionMode === 'personal' ? 'bg-white shadow text-gray-800' : 'text-gray-400'}`}
                    >
                        个人
                    </button>
                </div>
             </div>

             <div className="flex items-center gap-6">
                {/* 左侧：CSS 饼图 */}
                <div className="relative w-28 h-28 shrink-0 rounded-full" style={{background: pieChartGradient}}>
                    {/* 中间镂空形成环形图 */}
                    <div className="absolute inset-4 bg-white rounded-full flex flex-col items-center justify-center">
                        <span className="text-[10px] text-gray-400">总计</span>
                        <span className="text-xs font-bold text-gray-800">¥{(compositionMode === 'team' ? totalExpenseCNY : myPersonalTotalCost).toFixed(0)}</span>
                    </div>
                </div>

                {/* 右侧：分类列表 */}
                <div className="flex-1 space-y-2 min-w-0">
                    {categoryStats.map((cat) => (
                        <div 
                          key={cat.key} 
                          onClick={() => setSelectedCategory(cat)}
                          className="flex items-center justify-between p-1.5 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer group"
                        >
                            <div className="flex items-center gap-2 min-w-0">
                                <div className="w-2 h-2 rounded-full shrink-0" style={{backgroundColor: cat.colorCode}}></div>
                                <span className="text-xs text-gray-600 truncate">{cat.name}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs">
                                <span className="font-bold text-gray-800">¥{cat.value.toFixed(0)}</span>
                                <span className="text-gray-400 w-8 text-right">{cat.percent}%</span>
                            </div>
                        </div>
                    ))}
                    {categoryStats.length === 0 && <div className="text-xs text-gray-400 text-center py-4">暂无数据</div>}
                </div>
             </div>
           </div>
        </div>

        {/* 专属账单明细弹窗 */}
        {showPersonalBillDetail && (
            <div className="absolute inset-0 z-50 bg-[#f7f7f7] animate-in slide-in-from-bottom duration-300 flex flex-col">
                <div className="bg-white px-4 py-3 flex items-center gap-3 shadow-sm shrink-0 z-10">
                    <button onClick={() => setShowPersonalBillDetail(false)} className="p-1 hover:bg-gray-100 rounded-full"><ChevronLeft size={24}/></button>
                    <span className="font-bold text-lg flex-1">我的专属账单明细</span>
                </div>
                <div className="flex-1 overflow-y-auto p-4">
                    <div className="bg-blue-50 text-blue-600 p-3 rounded-xl text-xs mb-4 flex gap-2">
                        <AlertCircle size={16} className="shrink-0"/>
                        <div>这里展示了所有你需要承担费用的项目，金额已自动按分摊比例折算为人民币。</div>
                    </div>
                    <div className="space-y-3">
                        {myPersonalExpensesList.map(item => (
                            <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center">
                                <div>
                                    <div className="font-bold text-gray-800 text-sm mb-1">{item.title}</div>
                                    <div className="text-xs text-gray-400 flex items-center gap-2">
                                        <span>{item.date.split(' ')[0]}</span>
                                        {item.isPrivate ? <span className="bg-gray-100 px-1.5 rounded text-gray-500">私账</span> : <span className="bg-blue-50 text-blue-500 px-1.5 rounded">公摊</span>}
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-[#07c160]">¥ {item.myShare.toFixed(2)}</div>
                                    <div className="text-[10px] text-gray-400 mt-0.5">
                                        原币: {item.amount} {item.currency}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        )}

        {/* 分类详情弹窗 (复用逻辑) */}
        {selectedCategory && (
            <div className="absolute inset-0 bg-black/50 z-50 flex items-end animate-in fade-in duration-200">
               <div className="w-full bg-white rounded-t-2xl h-[70vh] flex flex-col animate-in slide-in-from-bottom duration-300">
                  <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50 rounded-t-2xl">
                    <span className="font-bold text-gray-800 flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${selectedCategory.bg}`}>
                         <selectedCategory.icon size={16} style={{color: selectedCategory.color}}/>
                      </div>
                      {selectedCategory.name} ({compositionMode === 'team' ? '团队' : '个人'})
                    </span>
                    <button onClick={() => setSelectedCategory(null)} className="p-1 bg-gray-200 rounded-full">
                      <X size={16} className="text-gray-600"/>
                    </button>
                  </div>
                  <div className="flex-1 overflow-y-auto p-4">
                     {expenses
                        .filter(e => (e.category || 'other') === selectedCategory.key) // 先按分类滤
                        .filter(e => {
                            // 再按当前模式滤
                            if (compositionMode === 'team') return !e.isPrivate;
                            return getPersonalShare(e) > 0;
                        })
                        .map(item => (
                       <div key={item.id} className="flex items-center justify-between py-3 border-b border-gray-50">
                          <div className="flex items-center gap-3">
                             <div className={`w-9 h-9 rounded-full flex items-center justify-center ${CATEGORIES[item.category].bg}`}>
                                <CategoryIcon type={item.category} />
                             </div>
                             <div>
                                <div className="font-medium text-gray-800 flex items-center gap-1">
                                   {item.title}
                                   {item.isPrivate && <Lock size={12} className="text-gray-400"/>}
                                </div>
                                <div className="text-xs text-gray-400">
                                   {item.date.split(' ')[0]} · {item.payer}付款
                                </div>
                             </div>
                          </div>
                          <div className="text-right">
                             {/* 显示金额：如果是个人模式，显示分摊额；团队模式显示总额 */}
                             <div className="font-bold text-gray-800">
                               {compositionMode === 'personal' 
                                 ? `¥ ${getPersonalShare(item).toFixed(1)}` 
                                 : `${item.currency === 'CNY' ? '¥' : item.currency === 'JPY' ? 'JP¥' : '$'}${item.amount}`
                               }
                             </div>
                             {compositionMode === 'personal' && (
                                 <div className="text-[10px] text-gray-400">分摊金额</div>
                             )}
                          </div>
                       </div>
                     ))}
                     {/* 空状态处理略 */}
                  </div>
               </div>
            </div>
        )}

      </div>
    );
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-800 font-sans">
      <div className="w-full max-w-md h-[800px] max-h-screen bg-white shadow-2xl overflow-hidden relative flex flex-col">
        {/* 内容区域 */}
        <div className="flex-1 relative overflow-hidden">
           {activeTab === 'itinerary' && <ItineraryPage />}
           {activeTab === 'expenses' && <ExpensesPage />}
           {activeTab === 'report' && <ReportPage />}
        </div>
        <div className="h-[calc(48px+env(safe-area-inset-bottom))] pb-[env(safe-area-inset-bottom)] bg-white border-t border-gray-200 flex fixed bottom-0 w-full max-w-md z-40">
          <div className={`flex-1 flex flex-col items-center justify-center cursor-pointer ${activeTab === 'itinerary' ? 'text-[#07c160]' : 'text-gray-400'}`} onClick={() => setActiveTab('itinerary')}><MapPin size={24} /><span className="text-[10px] mt-1 font-medium">行程</span></div>
          <div className={`flex-1 flex flex-col items-center justify-center cursor-pointer ${activeTab === 'expenses' ? 'text-[#07c160]' : 'text-gray-400'}`} onClick={() => setActiveTab('expenses')}><Wallet size={24} /><span className="text-[10px] mt-1 font-medium">记账</span></div>
          <div className={`flex-1 flex flex-col items-center justify-center cursor-pointer ${activeTab === 'report' ? 'text-[#07c160]' : 'text-gray-400'}`} onClick={() => setActiveTab('report')}><PieChart size={24} /><span className="text-[10px] mt-1 font-medium">简报</span></div>
        </div>
      </div>
      
      {/* Toast 组件 */}
      <Toast show={toast.show} message={toast.message} type={toast.type} />
    </div>
  );
}
