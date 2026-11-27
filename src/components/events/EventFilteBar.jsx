import { useDebounce } from '@/hooks/useDebouncing';
import { useEventFilters } from '@/hooks/useEventFilters';
import api from '@/lib/axios';
import { memo, useEffect, useMemo, useState } from 'react';


export const EventFilteBar = memo(() => {
    const { updateParams, filters } = useEventFilters();
    const [categories, setCategoties] = useState([])
    const [isCategoriesLoading, setIsCategoriesLoading] = useState(true)
    const [searchVal, setSearchVal] = useState(filters.search)
    const debounceValue = useDebounce(searchVal, 1000)
    console.log({ searchVal, debounceValue });

    function handleFormatChange(format) {
        updateParams({ format })
    }

    function handleIsPaid(entry) {
        updateParams({ isPaid: entry })
    }

    function handleSearch(e) {
        e.preventDefault();
        updateParams({ search: searchVal.trim() })
    }

    async function fetchCategories() {
        setIsCategoriesLoading(true)
        try {
            let { data } = await api.get("/api/categories")
            console.log(data);
            setCategoties(data)
        } catch (error) { }
        setIsCategoriesLoading(false)
    }

    useEffect(() => {
        fetchCategories()
    }, [])

    useEffect(() => {
        let trimmedValue = debounceValue.trim()
        if (trimmedValue !== filters.search) {
            updateParams({ search: trimmedValue })
        }


    }, [debounceValue, filters.search])



    const activeFormat = filters.format
    const activeCategoryEvent = filters.category

    const totalCategoryEvent = useMemo(() => {
        return categories.reduce((acc, currVal) => {
            acc += currVal.eventCount
            return acc
        }, 0)
    }, [categories])

    return (
        <div className="space-y-4">
            {/* Top Search & Primary Filters Row */}
            <div className="bg-white rounded-2xl border border-[#EBE8DF] p-3 shadow-subtle flex flex-col md:flex-row items-stretch md:items-center gap-3">
                {/* Search Input */}
                <div className="relative flex-1">
                    <span className="text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 text-xs">
                        🔍
                    </span>
                    <form onSubmit={handleSearch}>
                        <input
                            value={searchVal}
                            onChange={(e) => setSearchVal(e.target.value)}
                            type="text"
                            name="search"
                            placeholder="Search by topic, category, artist, city, or venue..."
                            className="w-full pl-9 pr-9 py-2 text-sm rounded-xl bg-[#FAF9F5] border border-[#DDD9CE] focus:bg-white focus:border-[#E65100] focus:ring-2 focus:ring-[#E65100]/20 text-[#111] placeholder-stone-400 outline-none transition-all"
                        />
                    </form>
                </div>

                {/* City Filter */}
                <div className="relative min-w-37.5">
                    <span className="text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-xs">
                        📍
                    </span>
                    <select
                        name="city"
                        className="w-full pl-8 pr-7 py-2 text-xs font-medium rounded-xl bg-[#FAF9F5] border border-[#DDD9CE] focus:border-[#E65100] outline-none text-stone-800 appearance-none cursor-pointer"
                    >
                        <option value="All">All Locations</option>
                        <option value="Bengaluru">Bengaluru</option>
                        <option value="Mumbai">Mumbai</option>
                        <option value="Delhi NCR">Delhi NCR</option>
                        <option value="Pune">Pune</option>
                        <option value="Hyderabad">Hyderabad</option>
                        <option value="Jaipur">Jaipur</option>
                        <option value="Goa">Goa</option>
                        <option value="Kolkata">Kolkata</option>
                        <option value="Ahmedabad">Ahmedabad</option>
                        <option value="Chennai">Chennai</option>
                        <option value="Chandigarh">Chandigarh</option>
                    </select>
                    <span className="text-stone-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-xs">
                        ▼
                    </span>
                </div>

                {/* Date Filter */}
                <div className="relative">
                    <button
                        type="button"
                        className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-xl border transition-all cursor-pointer select-none bg-[#FAF9F5] border-[#DDD9CE] text-stone-700 hover:bg-stone-100"
                    >
                        <span>📅</span>
                        <span>Filter by Date</span>
                        <span className="text-stone-400 text-xs">▼</span>
                    </button>
                </div>

                {/* Sorting Dropdown */}
                <div className="relative min-w-35">
                    <select
                        name="sort"
                        className="w-full px-3 py-2 text-xs font-medium rounded-xl bg-[#FAF9F5] border border-[#DDD9CE] focus:border-[#E65100] outline-none text-stone-800 appearance-none cursor-pointer"
                    >
                        <option value="startDate_asc">Earliest First</option>
                        <option value="startDate_desc">Latest First</option>
                        <option value="price_asc">Price: Low to High</option>
                        <option value="price_desc">Price: High to Low</option>
                        <option value="title_asc">Title: A – Z</option>
                    </select>
                    <span className="text-stone-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-xs">
                        ▼
                    </span>
                </div>

                {/* Reset Filters CTA */}
                <button
                    type="button"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-xl transition-colors shrink-0 cursor-pointer"
                >
                    <span>🔄</span>
                    <span>Reset</span>
                </button>
            </div>

            {/* Category Suggestions Banner */}
            <div className="bg-orange-50/80 border border-orange-200/80 rounded-xl p-2.5 flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2 text-xs text-orange-950 font-medium flex-wrap">
                    <span className="text-[#E65100] font-bold inline-flex items-center gap-1">
                        <span>🏷️</span> Category match:
                    </span>
                    <span>Looking for events in these categories?</span>
                </div>
                <div className="flex items-center gap-1.5 flex-wrap">
                    <button
                        type="button"
                        className="px-2.5 py-1 rounded-lg bg-white hover:bg-orange-600 hover:text-white border border-orange-200 text-xs font-semibold text-[#E65100] transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                    >
                        <span>Technology & AI</span>
                        <span className="text-[10px] opacity-75 font-mono">
                            (14 events)
                        </span>
                        <span>→</span>
                    </button>
                </div>
            </div>

            {/* Categories horizontal pill bar */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                {/* All Disciplines Pill */}
                <button
                    type="button"
                    onClick={() => updateParams({ category: "" })}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer flex items-center gap-1.5
                                 ${activeCategoryEvent === ""
                            ? "bg-stone-800 text-white border-stone-800 "
                            : "bg-white border-[#DDD9CE] text-stone-600 hover:bg-stone-50"
                        }`}
                >
                    <span>All Categories</span>
                    {!isCategoriesLoading && (
                        <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-stone-100 text-stone-500
                                ${activeCategoryEvent === ""
                                ? "bg-stone-800 text-white border-stone-800"
                                : "bg-stone-100 text-stone-600"
                            }`}>
                            {totalCategoryEvent}
                        </span>)}
                </button>

                {
                    categories.map((cat) =>
                        <button
                            key={cat._id || cat.id}
                            type="button"
                            onClick={() => updateParams({ category: cat.name })}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer flex items-center gap-1.5
                                 ${activeCategoryEvent === cat.name
                                    ? "bg-stone-800 text-white border-stone-800 "
                                    : "bg-white border-[#DDD9CE] text-stone-600 hover:bg-stone-50"
                                }`}
                        >
                            <span>{cat.name}</span>
                            <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-stone-100 text-stone-500
                                ${activeCategoryEvent === cat.name
                                    ? "bg-stone-800 text-white border-stone-800"
                                    : "bg-stone-100 text-stone-600"
                                }`}>
                                {cat.eventCount || 0}
                            </span>
                        </button>)
                }

            </div>

            {/* Format & Pricing Pills */}
            <div className="flex items-center justify-between text-xs text-stone-500 flex-wrap gap-2 pt-1">
                <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-stone-700">Format:</span>
                    {["", "in-person", "online", "hybrid"].map((f, i) => (
                        <button
                            key={i}
                            type="button"
                            onClick={() => handleFormatChange(f)}

                            className={`px-2.5 py-1 rounded-lg border text-xs font-medium capitalize transition-all cursor-pointer ${activeFormat === f
                                ? "bg-stone-800 text-white border-stone-800 "
                                : "bg-white border-[#DDD9CE] text-stone-600 hover:bg-stone-50"
                                }`}


                        >
                            {f ? f : "All Formats"}
                        </button>
                    ))}
                </div>

                <div className="flex items-center gap-2">
                    <span className="font-semibold text-stone-700">Entry:</span>
                    <button
                        type="button"
                        onClick={() => handleIsPaid("")}
                        className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-all cursor-pointer ${filters.isPaid === "" || null
                            ? "bg-stone-800 text-white border-stone-800"
                            : "bg-white border-[#DDD9CE] text-stone-600"
                            }`}
                    >
                        All
                    </button>
                    <button
                        onClick={() => handleIsPaid(false)} // isPaid = false
                        type="button"
                        className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-all cursor-pointer ${filters.isPaid === false
                            ? "bg-emerald-700 text-white border-emerald-700"
                            : "bg-white border-[#DDD9CE] text-stone-600 hover:bg-stone-50"
                            }`}
                    >
                        Free
                    </button>
                    <button
                        onClick={() => handleIsPaid(true)} // isPaid = true
                        type="button"
                        className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-all cursor-pointer ${filters.isPaid === true
                            ? "bg-stone-800 text-white border-stone-800"
                            : "bg-white border-[#DDD9CE] text-stone-600 hover:bg-stone-50"
                            }`}
                    >
                        Paid
                    </button>
                </div>
            </div>
        </div>
    )
}) 
