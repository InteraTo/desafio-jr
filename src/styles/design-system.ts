export const theme = {
    background: "min-h-screen bg-[#020617] flex flex-col items-center justify-center text-white relative px-4 overflow-hidden",
    glow: "absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-900/20 blur-[120px] rounded-full pointer-events-none",

    // Modais
    modalOverlay: "fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/80 backdrop-blur-sm p-0 md:p-4",
    modalContent: "relative w-full max-w-md bg-[#020617] md:bg-slate-900/60 border-t md:border border-sky-500/30 rounded-t-[2.5rem] md:rounded-3xl p-6 md:p-8 shadow-2xl backdrop-blur-2xl animate-in slide-in-from-bottom duration-300 flex flex-col",

    // Inputs e Labels
    input: "w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:border-sky-500 outline-none transition-all placeholder:text-slate-600",
    label: "flex items-center gap-2 text-[10px] font-medium text-slate-400 ml-1 uppercase",

    // Botões (Novas definições)
    buttonBase: "py-3 px-6 rounded-xl font-bold flex items-center justify-center gap-2 text-sm transition-all disabled:opacity-50",
    buttonPrimary: "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-sky-900/20 hover:opacity-90",
    buttonSecondary: "bg-white text-slate-900 hover:bg-slate-200",
    buttonOutline: "bg-slate-800/50 border border-slate-700 hover:bg-slate-700 text-white",
    buttonAction: "bg-sky-600 hover:bg-sky-500 shadow-lg shadow-sky-500/20",

    // Dashboard Layout
    dashContainer: "min-h-screen bg-[#020617] text-white font-sans selection:bg-cyan-500/30",
    dashMain: "max-w-[1600px] mx-auto px-8 pb-12",
    header: "flex justify-between items-center p-8 max-w-[1600px] mx-auto",

    // Search Bar
    searchWrapper: "relative flex-1 group",
    searchInput: "w-full bg-slate-900/40 border border-slate-800 rounded-2xl py-4 pl-14 pr-32 outline-none focus:border-cyan-500/50 transition-all text-white placeholder:text-slate-600",
    searchIcon: "absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400 transition-colors",

    // Grid
    petGrid: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6",

    cardBase: "flex flex-col gap-2 w-full max-w-sm",
    cardHeader: "relative flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer",
    cardHeaderActive: "bg-[#0f172a] border-[#0095ff] shadow-[0_0_15px_rgba(0,149,255,0.2)]",
    cardHeaderInactive: "bg-[#0f172a]/40 border-white/5 hover:border-[#0095ff]/50",

    cardExpanded: "bg-[#0f172a] border border-[#0095ff] rounded-2xl p-5 space-y-4 animate-in slide-in-from-top-2 duration-200",
    badgeOwner: "w-2 h-2 rounded-full border border-white/20",
    // Pagination
    pagination: "mt-16 flex justify-end items-center gap-4 text-slate-400 text-sm",
    pageBtn: "p-2 border border-slate-800 rounded-full hover:bg-slate-800 transition-colors disabled:opacity-30",

    modalCreateContent: "relative w-full max-w-xl bg-[#020617] border border-white/10 rounded-[2.5rem] p-10 shadow-2xl flex flex-col",
    gridTwoCols: "grid grid-cols-2 gap-x-6 gap-y-8",

    // Toggle Buttons (Cachorro/Gato)
    toggleBase: "flex-1 py-4 rounded-xl border text-xs font-bold transition-all",
    toggleActive: "bg-white text-black border-white",
    toggleInactive: "bg-transparent border-white/10 text-white/40 hover:text-white/60",

    // Datepicker Anchor
    dateAnchor: "w-full bg-[#0f172a]/50 border border-white/10 rounded-xl px-5 py-4 text-sm text-white text-left focus:border-[#0095ff] outline-none"

};

