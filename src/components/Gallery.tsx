import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Camera, Heart, MapPin } from "lucide-react";
import { useLang } from "../contexts/LanguageContext";

type GalleryCaptionKey = "dhow" | "stoneTown" | "palms" | "paje" | "spices" | "tortoise";

type GalleryItem = { id: number; captionKey: GalleryCaptionKey; image: string; baseLikes: number };

const fallbackGalleryItems: GalleryItem[] = [
	{
		id: 1,
		captionKey: "dhow",
		image: "https://images.pexels.com/photos/6607184/pexels-photo-6607184.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
		baseLikes: 1240,
	},
	{
		id: 2,
		captionKey: "stoneTown",
		image: "https://images.pexels.com/photos/21618974/pexels-photo-21618974.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
		baseLikes: 980,
	},
	{
		id: 3,
		captionKey: "palms",
		image: "https://images.pexels.com/photos/1724431/pexels-photo-1724431.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
		baseLikes: 865,
	},
	{
		id: 4,
		captionKey: "paje",
		image: "https://images.pexels.com/photos/5993609/pexels-photo-5993609.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
		baseLikes: 1520,
	},
	{
		id: 5,
		captionKey: "spices",
		image: "https://images.pexels.com/photos/39367487/pexels-photo-39367487.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
		baseLikes: 740,
	},
	{
		id: 6,
		captionKey: "tortoise",
		image: "https://images.pexels.com/photos/27920721/pexels-photo-27920721.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
		baseLikes: 910,
	},
];

export default function Gallery() {
	const { tr } = useLang();
	const gal = tr.gallery;
	const [likedIds, setLikedIds] = useState<number[]>([]);
	const [uploadedItems, setUploadedItems] = useState<Array<{ id: number; image: string; title: string }>>([]);

	const toggleLike = (id: number) => {
		setLikedIds((prev) =>
			prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
		);
	};

	useEffect(() => {
		const apiUrl = import.meta.env.VITE_API_URL || "/api/v1";
		fetch(`${apiUrl}/admin/images/?section=gallery`)
			.then((response) => response.json())
			.then((payload) => setUploadedItems(payload.images || []))
			.catch(() => undefined);
	}, []);

	const galleryItems = uploadedItems.length > 0 ? uploadedItems : fallbackGalleryItems;

	return (
		<section id="gallery" className="py-24 bg-slate-50 border-t border-slate-100">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center mb-16 space-y-3">
					<span className="inline-block px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-700 text-xs font-bold uppercase tracking-wider">
						{gal.badge}
					</span>
					<h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
						{gal.title}
					</h2>
					<p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg">
						{gal.subtitle}
					</p>
				</div>

				<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
					{uploadedItems.map((item) => (
						<motion.div
							key={`uploaded-${item.id}`}
							whileHover={{ y: -5 }}
							className="group relative rounded-2xl overflow-hidden border border-slate-200/80 bg-white shadow-sm hover:shadow-xl transition-all"
						>
							<div className="relative h-64 overflow-hidden">
								<img
									src={item.image}
									alt={item.title || "Zanzibar gallery"}
									loading="lazy"
									className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
								<div className="absolute bottom-4 inset-x-4">
									<h3 className="text-white font-bold text-base sm:text-lg drop-shadow">
										{item.title || "Zanzibar"}
									</h3>
								</div>
								<div className="absolute top-4 end-4 flex gap-2">
									<div className="w-9 h-9 rounded-full bg-white/90 flex items-center justify-center shadow">
										<Camera className="w-4 h-4 text-slate-600" />
									</div>
								</div>
							</div>
						</motion.div>
					))}
					{galleryItems.map((item: (typeof galleryItems)[number]) => {
						const staticItem = item as GalleryItem;
						const isLiked = likedIds.includes(staticItem.id);
						const caption = gal.captions[staticItem.captionKey];
						return (
							<motion.div
								key={staticItem.id}
								whileHover={{ y: -5 }}
								className="group relative rounded-2xl overflow-hidden border border-slate-200/80 bg-white shadow-sm hover:shadow-xl transition-all"
							>
								<div className="relative h-64 overflow-hidden">
									<img
										src={staticItem.image}
										alt={caption}
										loading="lazy"
										className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
									/>
									<div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
									<div className="absolute bottom-4 inset-x-4">
										<h3 className="text-white font-bold text-base sm:text-lg drop-shadow">
											{caption}
										</h3>
									</div>
									<div className="absolute top-4 end-4 flex gap-2">
										<button
											type="button"
											onClick={() => toggleLike(staticItem.id)}
											aria-label="Like photo"
											className="w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow transition-transform active:scale-90"
										>
											<Heart
												className={`w-4 h-4 ${
													isLiked
														? "fill-pink-500 text-pink-500"
														: "text-slate-600"
												}`}
											/>
										</button>
										<div className="w-9 h-9 rounded-full bg-white/90 flex items-center justify-center shadow">
											<Camera className="w-4 h-4 text-slate-600" />
										</div>
									</div>
								</div>
								<div className="p-4 flex justify-between items-center">
									<span className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
										<MapPin className="w-3.5 h-3.5 text-orange-500" />
										Zanzibar
									</span>
									<span className="text-xs font-bold text-orange-600">
										♥{" "}
										{(staticItem.baseLikes + (isLiked ? 1 : 0)).toLocaleString()}
									</span>
								</div>
							</motion.div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
