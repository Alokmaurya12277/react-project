import { useMemo } from "react";
import { useSearchParams } from "react-router";

   {/* YE URL SE DATA GET KRTA HAI AND SET KARTA HAI */}
export function useEventFilters() {
    const [searchParams, setSearchParams] = useSearchParams()
    const isPaidParams = searchParams.get("isPaid")
    
    const filters = useMemo(() => {
        return {
            format: searchParams.get("format") || "",
            isPaid: searchParams.get("isPaid") === "true" ? true : isPaidParams === "false" ? false : "",
            category: searchParams.get("category") || "",
            search: searchParams.get("search") || "",
            city: searchParams.get("city") || "All",
            sort: searchParams.get("sort") || "startDate",
            order: searchParams.get("order") || "asc",
            startDate : searchParams.get("startDate") || null,
            endDate : searchParams.get("endDate") || null
        }
    }, [searchParams])
    
    {/*YE MULTIPLE KEY AND VALUE URL ME SET KRNE KE LIYE ALLOW KARTA HAI */}
    function updateParams(updates) {
        const params = new URLSearchParams(searchParams);
        Object.entries(updates).forEach(([key, val]) => {
            if (val !== undefined && val !== "" && val !== null) {
                params.set(key, String(val))
            } else {
                params.delete(key)
            }
        })
        setSearchParams(params)
    }

    function apiQueryString() {
        const params = new URLSearchParams()

        if (filters.format) {
            params.set("format", filters.format)
        }
        if (filters.isPaid !== "") {
            params.set("isPaid", String(filters.isPaid))
        }
        if (filters.category) {
            params.set("category", String(filters.category))
        }
        if (filters.search) {
            params.set("search", String(filters.search))
        }
        if (filters.sort) {
            params.set("sort", String(filters.sort))
        }
        if (filters.order) {
            params.set("order", String(filters.order))
        }
        if(filters.startDate){
            params.set("startDate", filters.startDate)
        }
        if(filters.endDate){
            params.set("endDate",filters.endDate)
        }

        return params.toString()
    }

    const hasActiveFilters = useMemo(() => {
        return Boolean(
            filters.search || filters.category || filters.city !== "All" ||
            filters.isPaid !== "" ||
            filters.order !== "asc" ||
            filters.sort !== "startDate" ||
            filters.format ||
            filters.startDate ||
            filters.endDate
        ) 
    }, [filters])

    function resetFilters() {
        setSearchParams(new URLSearchParams())
    }
    return {
        apiQueryString, 
        updateParams,
        searchParams,
        filters,
        hasActiveFilters,
        resetFilters
    }
}