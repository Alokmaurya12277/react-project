import { formatEventDate, formatPrice } from "@/lib/utils";
import { toggalFavorites } from "@/store/slices/favoriteSlice";
import { Bookmark, Calendar } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router";
import { toast } from "sonner";

export function handleFevorite(e, event, dispatch, isFevorite) {
  e.preventDefault()
  dispatch(toggalFavorites(event))
  if (isFevorite) {
    toast.info(`Removed "${event?.title}" from saved events`)
  } else {
    toast.success(`Saved "${event?.title}" to your collection!`)
  }

}
export default function EventCards({ event }) {


  const { city,
    currency,
    id,
    image,
    title,
    startDate,
    format,
    price,
    slug,
    category: { name }
  } = event

  const dispatch = useDispatch();
  const isFevorite = useSelector((state) =>
    state.favorites.items.some(
      (e) => (e.id || e._id) === (event.id || event._id))

  );


  return (
    <Link
      to={`/events/${slug}`}
      className="group bg-white rounded-2xl border border-[#EAE7DC] overflow-hidden flex flex-col justify-between shadow-[0_2px_8px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_24px_-8px_rgba(0,0,0,0.08)] hover:border-[#D5D0C2] hover:-translate-y-0.5 transition-all duration-300"
    >
      <div>
        <div className="relative aspect-16/10 overflow-hidden bg-stone-100">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          />

          <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/70 text-white backdrop-blur-md shadow-sm">
              {name}
            </span>

            <button
              onClick={(e) => handleFevorite(e, event, dispatch, isFevorite)}
              type="button"
              className="pointer-events-auto w-8 h-8 rounded-full bg-white/90 backdrop-blur-md shadow-sm border border-black/5 flex items-center justify-center hover:bg-white hover:scale-110 active:scale-95 transition-all text-stone-700 hover:text-stone-900 cursor-pointer text-xs"
            >
              <Bookmark
                className={`w-4 h-4 transition-colors ${isFevorite
                    ? "fill-[#E65100] text-[#E65100]"
                    : "text-stone-600"
                  }`} />
            </button>
          </div>
        </div>

        <div className="p-4 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#C2410C]">
            <Calendar className="w-4 h-4" />
            <span>{formatEventDate(startDate)}</span>
            <span className="text-stone-300 font-normal">•</span>
            <span className="text-stone-500 font-normal truncate">{city}</span>
          </div>

          <h3 className="font-bold text-base text-[#111] leading-snug line-clamp-2 group-hover:text-[#E65100] transition-colors">
            {title}
          </h3>
        </div>
      </div>

      <div className="px-4 pb-4 pt-3 border-t border-[#F2EFE8] flex items-center justify-between text-xs mt-1">
        <span className="capitalize text-stone-500 font-medium">{format}</span>
        <span className="text-sm font-bold text-stone-900">
          {formatPrice(price, currency)}
        </span>
      </div>
    </Link>
  );
}
