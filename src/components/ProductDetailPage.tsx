/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  ArrowLeft,
  ShoppingBag,
  ShieldAlert,
  Award,
  Globe,
  Star,
  Sparkles,
  FileCheck
} from "lucide-react";
import { Product } from "../types";
import { DesignTemplate, initialReviews } from "../data/seedData";
import { getLocalizedProduct } from "../utils/translationUtils";
import { staticTranslations } from "../data/staticTranslations";

interface ProductDetailPageProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, size?: string, color?: string) => void;
  currentTemplate: DesignTemplate;
  onToggleWishlist?: (product: Product) => void;
  isWishlisted?: boolean;
  complianceDocs?: any[];
  currentLang?: "id" | "en" | "ar" | "ja" | "ko";
  themeMode?: "light" | "dark";
}

export default function ProductDetailPage({
  product: rawProduct,
  onClose,
  onAddToCart,
  currentTemplate,
  onToggleWishlist = () => {},
  isWishlisted = false,
  complianceDocs = [],
  currentLang = "id",
  themeMode
}: ProductDetailPageProps) {
  const lang = currentLang || "id";
  const product = getLocalizedProduct(rawProduct, lang);
  
  const t = (key: string) => {
    return (staticTranslations[lang] as any)?.[key] || (staticTranslations["id"] as any)?.[key] || key;
  };
  const [selectedQty, setSelectedQty] = useState(1);
  const [activeTab, setActiveTab] = useState<"detail" | "ingredients" | "legal" | "reviews">("detail");
  const [aiProductDescription, setAiProductDescription] = useState<string>("");
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  const [selectedSize, setSelectedSize] = useState<string>(product.size?.[0] || "");
  const [selectedColor, setSelectedColor] = useState<string>(product.color?.[0] || "");

  // Filter reviews for this specific product
  const realReviews = initialReviews.filter(
    (r) => r.product.toLowerCase().includes(product.name.toLowerCase()) || product.name.toLowerCase().includes(r.product.toLowerCase())
  );

  // Fallback high-quality review if empty, guaranteeing at least 1 review
  const productReviews = realReviews.length > 0 ? realReviews : [
    {
      id: "fallback-rev-1",
      customer: "Siti Rahma",
      product: product.name,
      rating: 5,
      review: product.category === "Fashion" 
        ? "Bahan linennya sangat nyaman, adem saat dipakai di cuaca panas, dan cutting-annya pas sekali di badan. Sangat mewah!"
        : product.category === "Craft"
        ? "Sangat indah! Detail pengerjaan yang sangat rapi dan kemasannya aman sekali. Sangat puas dengan keunikan karyanya."
        : product.category === "Skincare"
        ? "Sangat ramah di kulit sensitif saya, tidak menimbulkan kemerahan sama sekali. Hasilnya wajah terasa segar dan lembap."
        : product.category === "Herbal Wellness"
        ? "Rasa herbalnya enak sekali, hangat di tubuh dan sangat menyegarkan setelah diminum secara teratur."
        : "Produk premium berkualitas sangat tinggi, kemasan rapi dan pelayanan sangat memuaskan.",
      status: "Published"
    }
  ];

  // Generate an expert AI description based on product parameters
  const handleGenerateAiDescription = () => {
    setIsGeneratingAi(true);
    setTimeout(() => {
      let text = "";
      if (lang === "en") {
        if (product.category === "Skincare") {
          text = `✨ [Nusavara Lab AI Analysis] "${product.name}" is smartly formulated for ${product.skin_type?.join(", ")} skin types. The powerful combination of active ingredients ${product.ingredients?.slice(0, 3).join(" and ")} works synergistically to penetrate the stratum corneum, restoring skin resilience from environmental aggressors. Alcohol-free, synthetic fragrance-free, and safe for nursing mothers. 100% BPOM and Halal certified.`;
        } else if (product.category === "Fashion") {
          text = `✨ [Nusantara AI Stylist] "${product.name}" is designed with an elegant, modern relaxed-fit silhouette. Made of eco-friendly ${product.material} ramie fibers, it offers maximum breathability in tropical climates. Pairs perfectly with clean sand-ivory culottes for a sophisticated, understated look.`;
        } else if (product.category === "Herbal Wellness") {
          text = `✨ [AI Herbalist Consultant] The "${product.name}" remedy is crafted meticulously based on ancient Indonesian ancestral recipes. The essence of ${product.ingredients?.slice(0, 3).join(", ")} is empirically proven to build metabolic defense and gradually flush liver toxins. Regular consumption is recommended at a stable brewing temperature of 75°C.`;
        } else if (product.category === "Craft") {
          text = `✨ [AI Art Curator] "${product.name}" is hand-sculpted by skilled artisans of Studio ${product.artisan} in Yogyakarta. Embracing a modern wabi-sabi concept, its coarse texture reflects the raw purity of natural clay. Accompanied by an exclusive Certificate of Authenticity, it is a high-investment piece for modern interiors.`;
        } else {
          text = `✨ [AI Nusavara Curator] The "${product.name}" package is carefully selected to unite traditional craftsmanship with daily modern wellness. Highly recommended for corporations looking to elevate their brand prestige for key stakeholders.`;
        }
      } else if (lang === "ar") {
        if (product.category === "Skincare") {
          text = `✨ [تحليل الذكاء الاصطناعي لمختبر نوسافارا] تم تركيب "${product.name}" بذكاء لأنواع البشرة ${product.skin_type?.join(", ")}. المزيج القوي من المكونات النشطة ${product.ingredients?.slice(0, 3).join(" و ")} يعمل بشكل تآزري لاختراق طبقة الجلد القرنية، واستعادة مرونة البشرة من العوامل البيئية الضارة. خالي من الكحول والعطور الاصطناعية، وآمن للأمهات المرضعات. معتمد بنسبة 100٪ من BPOM وحلال.`;
        } else if (product.category === "Fashion") {
          text = `✨ [منسق الأزياء بالذكاء الاصطناعي] تم تصميم "${product.name}" بصورة عصرية مريحة وأنيقة. مصنوع من ألياف رامي ${product.material} الصديقة للبيئة ليوفر أقصى درجات التهوية في المناخات الاستوائية. يتماشى تمامًا مع سراويل الكولوتيس بلون الرمل العاجي لإطلالة راقية وبسيطة.`;
        } else if (product.category === "Herbal Wellness") {
          text = `✨ [مستشار الأعشاب بالذكاء الاصطناعي] تم تحضير علاج "${product.name}" بعناية فائقة بناءً على وصفات الأجداد الإندونيسيين القديمة. ثبت تجريبياً أن جوهر ${product.ingredients?.slice(0, 3).join(" و ")} يبني الدفاع الأيضي ويطرد سموم الكبد تدريجياً. يوصى بالاستهلاك المنتظم في درجة حرارة تخمير مستقرة تبلغ 75 درجة مئوية.`;
        } else if (product.category === "Craft") {
          text = `✨ [أمين الفن بالذكاء الاصطناعي] تم نحت "${product.name}" يدويًا بواسطة حرفيين مهرة في استوديو ${product.artisan} في يوجياكارتا. يعكس المفهوم العصري لـ wabi-sabi الملمس الخشن والجمال النقي للطين الطبيعي. يأتي مع شهادة أصالة حصرية، وهو قطعة استثمارية رائعة للديكورات الحديثة.`;
        } else {
          text = `✨ [أمين نوسافارا بالذكاء الاصطناعي] تم اختيار باقة "${product.name}" بعناية لدمج الحرفية التقليدية مع العافية الحديثة اليومية. نوصي بها بشدة للشركات التي تسعى لتعزيز مكانة علامتها التجارية لدى شركائها.`;
        }
      } else if (lang === "ja") {
        if (product.category === "Skincare") {
          text = `✨ [ヌサヴァラ研究室 AI分析] 「${product.name}」は、${product.skin_type?.join(", ")}の肌タイプ向けにスマートに処方されています。主要有効成分である${product.ingredients?.slice(0, 3).join("と")}の強力な組み合わせが相乗的に角質層へ浸透し、外的ストレスから肌の弾力を回復します。アルコールフリー、合成香料不使用で、授乳中の方にも安心です。BPOMおよびハラール認証100%取得済み。`;
        } else if (product.category === "Fashion") {
          text = `✨ [ヌサンタラ AIスタイリスト] 「${product.name}」は、エレガントでモダンなリラックスフィットのシルエットに仕上げられています。環境に優しいラミー麻（${product.material}）素材を使用し、熱帯気候でも最高の通気性を提供します。サンドアイボリーのワイドパンツと合わせることで、洗練された品のあるコーディネートが完成します。`;
        } else if (product.category === "Herbal Wellness") {
          text = `✨ [AIハーバリスト・コンサルタント] 「${product.name}」は、インドネシアの伝統的なレシピに基づいて丹念に作られた健康の秘訣です。${product.ingredients?.slice(0, 3).join("、")}のエキスは代謝の防衛線を築き、肝臓の老廃物を徐々に排出することが実証されています。75℃の安定した温度で淹れて定期的にお召し上がりいただくのが理想的です。`;
        } else if (product.category === "Craft") {
          text = `✨ [AIアートキュレーター] 「${product.name}」は、ジョグジャカルタのスタジオ「${product.artisan}」の熟練職人によって手作業で制作されました。モダンスタイルのわびさびを取り入れ、その素朴な質感は天然粘土のありのままの美しさを表現しています。限定の証明書（CoA）が付属し、モダンインテリア of コレクションとしても価値ある逸品です。`;
        } else {
          text = `✨ [AIヌサヴァラキュレーター] 「${product.name}」は、伝統工芸と現代のヘルスケアをシームレスに融合させた特選パッケージです。お取引先様へのブランドプレミアムを高めたい企業様のギフトとして強くお勧めします。`;
        }
      } else if (lang === "ko") {
        if (product.category === "Skincare") {
          text = `✨ [누사바라 연구소 AI 분석] "${product.name}"은 ${product.skin_type?.join(", ")} 피부 타입을 위해 지혜롭게 포뮬러화되었습니다. 핵심 활성 성분인 ${product.ingredients?.slice(0, 3).join(" 및 ")}의 시너지 결합이 각질층 깊숙이 침투하여 외부 유해 환경으로부터 피부 장벽을 복원합니다. 무알코올, 무인공향료로 수유부도 안심하고 사용할 수 있으며, 100% BPOM 및 할랄 인증을 완료했습니다.`;
        } else if (product.category === "Fashion") {
          text = `✨ [누산타라 AI 스타일리스트] "${product.name}"은 우아하고 현대적인 릴랙스 핏 실루엣을 선보입니다. 친환경 ${product.material} 모시(라미) 섬유로 제작되어 열대 기후에서도 극대화된 통풍성을 선사합니다. 샌드 아이보리 컬러의 슬랙스와 함께 매치하면 한층 격조 높고 우아한 룩이 완성됩니다.`;
        } else if (product.category === "Herbal Wellness") {
          text = `✨ [AI 허벌리스트 컨설턴트] "${product.name}"은 인도네시아 전통 왕실 비방을 현대적으로 재해석하여 완성한 웰니스 요법입니다. ${product.ingredients?.slice(0, 3).join(", ")}의 정수가 신진대사 방어벽을 구축하고 간 독소를 점진적으로 배출하도록 돕습니다. 75°C의 따뜻한 온도로 매일 정기적으로 음용하는 것을 권장합니다.`;
        } else if (product.category === "Craft") {
          text = `✨ [AI 아트 큐레이터] "${product.name}"은 요그야카르타의 명문 공방 ${product.artisan}에서 장인의 손끝으로 빚어낸 명작입니다. 현대적 와비사비 콘셉트를 투영한 거친 질감은 자연 점토 그대로의 순수한 아름다움을 담아냈습니다. 독점 정품 보증서(CoA)가 포함되어 현대적 인테리어를 위한 예술적 소장 가치가 뛰어납니다.`;
        } else {
          text = `✨ [AI 누사바라 큐레이터] "${product.name}" 패키지는 전통 크래프트 공예와 일상의 현대적 웰니스를 정교하게 엮어낸 특별 에디션입니다. 기업 가치와 프리미엄 브랜드 이미지를 전달하는 B2B 기프트 및 답례품으로 적극 추천합니다.`;
        }
      } else {
        // Fallback to id (Indonesian)
        if (product.category === "Skincare") {
          text = `✨ [AI Analisis Lab Nusavara] Produk "${product.name}" diformulasikan cerdas khusus untuk tipe kulit ${product.skin_type?.join(", ")}. Kombinasi zat utama ${product.ingredients?.slice(0, 3).join(" dan ")} bekerja secara sinergis menembus lapisan stratum korneum, mengembalikan kekuatan sel kulit dari agresi cuaca luar. Bebas alkohol, pewangi kimia kaku, serta aman bagi wanita menyusui. BPOM dan status Halal tervalidasi 100%.`;
        } else if (product.category === "Fashion") {
          text = `✨ [AI Stylist Nusantara] "${product.name}" dirancang modern mengejar aliran siluet relaxed fit yang anggun. Terbuat dari material ${product.material} berserat serat rami ramah lingkungan, menyerap keringat maksimal saat dipakai di iklim khatulistiwa. Sangat tepat dikombinasikan dengan celana kulot polos sand-ivory untuk melahirkan kesan berkelas bersahaja.`;
        } else if (product.category === "Herbal Wellness") {
          text = `✨ [AI Herbalis Konsultan] Ramuan "${product.name}" disatukan dengan saksama atas dasar resep warisan leluhur Indonesia. Esensi ${product.ingredients?.slice(0, 3).join(", ")} terbukti empiris membangun benteng metabolisme dan membuang akumulasi toksin hati secara bertahap. Konsumsi teratur dianjurkan pada suhu seduh stabil 75 derajat Celcius.`;
        } else if (product.category === "Craft") {
          text = `✨ [AI Kurator Karya] "${product.name}" dipahat manual oleh pengrajin andalan Studio ${product.artisan} Yogyakarta. Mengusung konsep wabi-sabi modern, tekstur kasarnya mencerminkan kemurnian elemen tanah alami. Produk ini memiliki Certificate of Authenticity eksklusif dan bernilai investasi tinggi untuk koleksi interior modern.`;
        } else {
          text = `✨ [AI Kurator Nusavara] Paket "${product.name}" dipilih cermat demi menyatukan cita rasa kriya tradisional serta asupan kebugaran modern harian. Direkomendasikan penuh bagi korporasi yang ingin meningkatkan nilai brand prestige di mata para pemangku kepentingan.`;
        }
      }
      setAiProductDescription(text);
      setIsGeneratingAi(false);
    }, 1200);
  };

  const handleWhatsAppInquiry = () => {
    let rawText = "";
    if (lang === "id") {
      rawText = `Halo Nusavara Local Premium, saya tertarik dengan produk "${product.name}" senilai Rp ${product.price.toLocaleString()}. Apakah batch ini masih ready?`;
    } else if (lang === "ar") {
      rawText = `مرحبًا نوسافارا المحلية المميزة، أنا مهتم بمنتج "${product.name}" بسعر Rp ${product.price.toLocaleString()}. هل هذه الدفعة متوفرة؟`;
    } else if (lang === "ja") {
      rawText = `こんにちはヌサヴァラ、Rp ${product.price.toLocaleString()}の「${product.name}」に興味があります。こちらの在庫はまだありますでしょうか？`;
    } else if (lang === "ko") {
      rawText = `안녕하세요 누사바라 로컬 프리미엄, Rp ${product.price.toLocaleString()} 상당의 "${product.name}" 제품에 관심이 있습니다. 재고가 있는지 문의드립니다.`;
    } else {
      rawText = `Hello Nusavara Local Premium, I am interested in "${product.name}" priced at Rp ${product.price.toLocaleString()}. Is this batch available?`;
    }
    const textMsg = encodeURIComponent(rawText);
    window.open(`https://wa.me/6281234567890?text=${textMsg}`, "_blank");
  };

  const renderBigImage = (type: string) => {
    const colorMap = {
      fashion: "bg-[#EAE6E1] dark:bg-stone-900",
      skincare: "bg-[#E2ECE9] dark:bg-stone-900",
      herbal: "bg-[#F3EFE0] dark:bg-stone-900",
      craft: "bg-[#F7EEE3] dark:bg-stone-900",
      gift: "bg-[#E8ECF5] dark:bg-stone-900",
      sustainable: "bg-[#EDECE6] dark:bg-stone-900"
    };
    return (
      <div className={`w-full aspect-square rounded-3xl flex items-center justify-center p-6 sm:p-10 relative overflow-hidden shadow-sm border border-stone-100 dark:border-stone-850 ${colorMap[type as keyof typeof colorMap] || "bg-stone-200 dark:bg-stone-900"}`}>
        <div className="transform transition-all duration-300 flex items-center justify-center w-full h-full">
          {type === "skincare" && (
            <div className="text-center scale-110">
              <div className="w-24 h-40 bg-white dark:bg-stone-800 border-2 border-emerald-950 dark:border-emerald-700 rounded-2xl shadow-xl flex flex-col justify-between p-4 relative mx-auto">
                <div className="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-950 dark:border-emerald-700 flex items-center justify-center text-[10px] font-extrabold text-emerald-950 dark:text-emerald-300 mx-auto">
                  NP
                </div>
                <div className="space-y-1">
                  <div className="h-1 w-12 bg-emerald-900 dark:bg-emerald-400 mx-auto rounded" />
                  <div className="h-1 w-8 bg-emerald-900/60 dark:bg-emerald-400/60 mx-auto rounded" />
                </div>
                <span className="text-[8px] font-mono font-black text-center text-emerald-950 dark:text-emerald-300">CERAMIDE BARRIER</span>
              </div>
              <p className="text-[10px] font-mono text-emerald-900 dark:text-emerald-400 font-bold uppercase mt-4">Nusavara Clean Skincare RI</p>
            </div>
          )}

          {type === "fashion" && (
            <div className="text-center scale-110">
              <div className="w-32 h-44 bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 rounded-none shadow-2xl p-6 relative mx-auto flex flex-col justify-between">
                <span className="text-[8px] font-mono tracking-widest font-black uppercase text-center block text-stone-900 dark:text-stone-100">NUSAVARA FIT</span>
                <div className="w-12 h-20 border-2 border-stone-900/30 dark:border-stone-100/30 mx-auto rounded-xs relative">
                  <div className="absolute top-2 left-2 right-2 h-8 bg-stone-900/10 dark:bg-stone-100/10" />
                </div>
                <span className="text-[9px] font-serif tracking-tight text-center font-bold italic text-stone-700 dark:text-stone-300">Premium Linen blend</span>
              </div>
            </div>
          )}

          {type === "herbal" && (
            <div className="text-center scale-110">
              <div className="w-32 h-32 rounded-full bg-amber-100 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 flex items-center justify-center mx-auto mb-4">
                <Award className="w-16 h-16 text-amber-800 dark:text-amber-300" />
              </div>
              <p className="text-[10px] font-mono text-amber-900 dark:text-amber-400 font-bold tracking-widest uppercase">100% Jamu Seduh Alami</p>
            </div>
          )}

          {type === "craft" && (
            <div className="text-center scale-110">
              <div className="w-32 h-32 bg-[#E07A5F]/10 dark:bg-[#E07A5F]/20 border-2 border-[#C35232] rounded-full mx-auto flex items-center justify-center relative shadow-lg">
                <div className="w-20 h-20 rounded-full border border-dashed border-[#C35232] dark:border-[#e07a5f] flex items-center justify-center">
                  <span className="text-[8px] font-mono tracking-tight text-[#C35232] dark:text-[#e07a5f] font-black">STONEWARE</span>
                </div>
              </div>
              <p className="text-[10px] font-mono text-amber-950 dark:text-amber-400 mt-4 font-bold uppercase">Yogyakarta Handmade Workshop</p>
            </div>
          )}

          {type === "gift" && (
            <div className="text-center scale-110">
              <div className="w-40 h-32 bg-slate-900 text-amber-300 border border-stone-800 flex flex-col justify-between p-4 shadow-2xl relative">
                <span className="text-[9px] font-mono tracking-widest font-bold">CORPORATE EXCLUSIVE</span>
                <div className="h-0.5 bg-amber-400 w-full" />
                <p className="text-[10px] font-serif italic text-white">"Nurture Wellness Kit Series"</p>
              </div>
            </div>
          )}

          {type === "sustainable" && (
            <div className="text-center scale-110">
              <div className="w-32 h-36 border-2 border-dashed border-emerald-900 dark:border-emerald-600 bg-[#FAF9F5] dark:bg-stone-800 p-4 flex flex-col justify-between shadow-lg">
                <span className="text-[8px] font-mono text-emerald-950 dark:text-emerald-300 font-bold block bg-emerald-50 dark:bg-emerald-950/40 p-1">RECYCLED TEXTILE CERTIFIED</span>
                <div className="h-12 w-full bg-emerald-900/10 dark:bg-emerald-100/10 rounded" />
                <span className="text-[9px] font-bold text-stone-700 dark:text-stone-300">Save Environment</span>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className={`w-full transition-colors duration-300 ${themeMode === "dark" ? "dark" : ""}`}>
      {/* Breadcrumbs Navigation Bar */}
      <div className="border-b border-stone-100 dark:border-stone-900 bg-stone-50/50 dark:bg-stone-950/20 py-4 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <button
            onClick={onClose}
            className="group flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-widest text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>{lang === "id" ? "Kembali ke Beranda" : "Back to Home"}</span>
          </button>
          
          <div className="text-[10px] font-mono font-bold text-stone-400 uppercase tracking-widest select-none hidden sm:block">
            {lang === "id" ? "Detail Produk Premium" : "Premium Product Specifications"}
          </div>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          
          {/* Left Visual Column */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Main Product Frame */}
            <div className="space-y-4">
              {product.badge && product.badge.length > 0 && (
                <div className="text-left">
                  <span className="inline-block px-3 py-1.5 bg-amber-500/10 dark:bg-amber-500/5 border border-amber-500/20 text-amber-700 dark:text-amber-400 text-[10px] font-mono font-bold uppercase tracking-wider rounded-lg">
                    Sertifikasi {product.badge.join(" & ")}
                  </span>
                </div>
              )}
              
              {renderBigImage(product.image || "fashion")}
              
              {/* Trust Badges Stamps */}
              <div className="p-4 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-850 rounded-2xl flex items-center justify-between gap-1.5 text-center text-[10px] font-mono font-bold text-stone-600 dark:text-stone-400">
                <div className="flex flex-col items-center gap-1.5 flex-1">
                  <ShieldAlert className="w-5 h-5 text-emerald-600" />
                  <span>100% AMAN</span>
                </div>
                <div className="h-8 w-px bg-stone-300 dark:bg-stone-800" />
                <div className="flex flex-col items-center gap-1.5 flex-1">
                  <Award className="w-5 h-5 text-amber-550" />
                  <span>ARTISAN</span>
                </div>
                <div className="h-8 w-px bg-stone-300 dark:bg-stone-800" />
                <div className="flex flex-col items-center gap-1.5 flex-1">
                  <Globe className="w-5 h-5 text-indigo-600" />
                  <span>LESTARI</span>
                </div>
              </div>
            </div>

            {/* AI description helper module - Crucial highlight of AI feature */}
            <div className="p-5 bg-stone-950 text-white rounded-2xl border border-stone-850 shadow-md">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] uppercase font-mono tracking-widest text-amber-300 font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 animate-bounce" /> Smart AI Writer
                </span>
                <span className="text-[10px] text-stone-500 font-mono font-bold uppercase">
                  {product.weight_gram}gr | Biteship
                </span>
              </div>

              <div className="mt-2 text-left">
                {isGeneratingAi ? (
                  <div className="space-y-2 py-2">
                    <div className="h-3 bg-stone-800 rounded animate-pulse w-full" />
                    <div className="h-3 bg-stone-800 rounded animate-pulse w-5/6" />
                    <div className="h-3 bg-stone-800 rounded animate-pulse w-4/5" />
                  </div>
                ) : aiProductDescription ? (
                  <div className="text-xs font-sans text-stone-300 leading-relaxed bg-stone-900/60 p-3.5 rounded-xl border border-stone-800/80">
                    <p className="italic font-light">"{aiProductDescription}"</p>
                    <button
                      onClick={handleGenerateAiDescription}
                      className="mt-3 text-[9px] uppercase font-mono tracking-wider text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      {lang === "id" ? "Regenerasi Deskripsi AI" : "Regenerate AI Description"}
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-4 space-y-3">
                    <p className="text-xs text-stone-400 leading-normal max-w-xs mx-auto">
                      {lang === "id" ? "Butuh penjelasan ahli bertenaga AI untuk produk batch premium ini?" : "Need an AI-powered expert description for this premium batch?"}
                    </p>
                    <button
                      onClick={handleGenerateAiDescription}
                      className="px-4 py-2 bg-amber-400 hover:bg-amber-350 active:scale-95 text-stone-950 text-xs font-bold uppercase tracking-wider rounded-lg flex items-center gap-1.5 mx-auto transition-all cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      {lang === "id" ? "Tulis Deskripsi Pintar" : "Generate Description"}
                    </button>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Right Info Column */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Product Header details */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-mono font-bold tracking-widest px-3 py-1 rounded-full bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-300 border border-stone-200/50 dark:border-stone-800">
                  {product.category}
                </span>
                {product.preorder && (
                  <span className="text-[10px] uppercase font-mono font-bold tracking-wider px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-200/30">
                    Pre-Order
                  </span>
                )}
                {(product.badge?.includes("Limited Drop") || product.badge?.includes("limited") || product.badge?.includes("Limited")) && (
                  <span className="text-[10px] uppercase font-mono font-bold tracking-wider px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300 border border-rose-200/30">
                    Limited Drop
                  </span>
                )}
              </div>
              
              <h1 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-stone-900 dark:text-white leading-tight">
                {product.name}
              </h1>

              <div className="flex items-center gap-5 pt-1">
                <span className="text-2xl sm:text-3xl font-bold font-mono text-emerald-700 dark:text-emerald-400">
                  Rp {product.price.toLocaleString("id-ID")}
                </span>
                <div className="flex items-center gap-1 text-amber-550 text-sm font-bold">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>4.9</span>
                  <span className="text-stone-400 font-normal">({productReviews.length || 12} {lang === "id" ? "Ulasan" : "Reviews"})</span>
                </div>
              </div>
            </div>

            {/* Advanced Specification Tabs Selector */}
            <div className="space-y-4">
              <div className="flex border-b border-stone-200 dark:border-stone-800 gap-5 overflow-x-auto pb-0.5">
                <button
                  onClick={() => setActiveTab("detail")}
                  className={`pb-2.5 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === "detail" ? "border-b-2 border-stone-900 dark:border-stone-100 text-stone-950 dark:text-white font-black" : "text-stone-500 dark:text-stone-400"
                  }`}
                >
                  {lang === "id" ? "Detail & Cerita" :
                   lang === "en" ? "Detail & Story" :
                   lang === "ar" ? "التفاصيل والقصة" :
                   lang === "ja" ? "詳細とストーリー" :
                   "상세 정보 및 스토리"}
                </button>
                
                <button
                  onClick={() => setActiveTab("ingredients")}
                  className={`pb-2.5 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === "ingredients" ? "border-b-2 border-stone-900 dark:border-stone-100 text-stone-950 dark:text-white font-black" : "text-stone-500 dark:text-stone-400"
                  }`}
                >
                  {lang === "id" ? "Bahan & Uji" :
                   lang === "en" ? "Ingredients & Tests" :
                   lang === "ar" ? "المكونات والاختبارات" :
                   lang === "ja" ? "成分と検査" :
                   "성분 및 테스트"}
                </button>

                <button
                  onClick={() => setActiveTab("legal")}
                  className={`pb-2.5 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === "legal" ? "border-b-2 border-stone-900 dark:border-stone-100 text-stone-950 dark:text-white font-black" : "text-stone-500 dark:text-stone-400"
                  }`}
                >
                  {lang === "id" ? "Legalitas BPOM" :
                   lang === "en" ? "Compliance & Legal" :
                   lang === "ar" ? "الامتثال والقانونية" :
                   lang === "ja" ? "コンプライアンスと法規" :
                   "규정 준수 및 적법성"}
                </button>
                
                <button
                  onClick={() => setActiveTab("reviews")}
                  className={`pb-2.5 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === "reviews" ? "border-b-2 border-stone-900 dark:border-stone-100 text-stone-950 dark:text-white font-black" : "text-stone-500 dark:text-stone-400"
                  }`}
                >
                  {lang === "id" ? `Ulasan (${productReviews.length})` :
                   lang === "en" ? `Reviews (${productReviews.length})` :
                   lang === "ar" ? `الآراء (${productReviews.length})` :
                   lang === "ja" ? `レビュー (${productReviews.length})` :
                   `리뷰 (${productReviews.length})`}
                </button>
              </div>

              {/* Dynamic Tabs Contents Layout */}
              <div className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed font-sans text-left min-h-[140px]">
                {activeTab === "detail" && (
                  <div className="space-y-4">
                    <p className="leading-relaxed font-light text-stone-600 dark:text-stone-300">{product.description}</p>
                    
                    {/* Specialized details based on Category */}
                    {product.category === "Fashion" && (
                      <div className="grid grid-cols-2 gap-4 p-4 bg-stone-50 dark:bg-stone-900/40 border border-stone-200 dark:border-stone-850 rounded-xl font-mono text-xs font-bold text-stone-700 dark:text-stone-300">
                        <div>
                          <span className="text-[10px] text-stone-400 dark:text-stone-500 uppercase block mb-1">
                            {lang === "id" ? "Material Kain:" : lang === "en" ? "Fabric Material:" : lang === "ar" ? "المادة:" : lang === "ja" ? "素材:" : "소재:"}
                          </span>
                          <span className="block text-stone-900 dark:text-stone-100 font-sans">{product.material || "Linen Premium Blend"}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-stone-400 dark:text-stone-550 uppercase block mb-1">
                            {lang === "id" ? "Siluet:" : lang === "en" ? "Silhouette:" : lang === "ar" ? "الملائمة:" : lang === "ja" ? "シルエット:" : "실루엣:"}
                          </span>
                          <span className="block text-stone-900 dark:text-stone-100 font-sans">{product.fit || "Relaxed Loose Fit"}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-stone-400 dark:text-stone-555 uppercase block mb-1">
                            {lang === "id" ? "Perawatan:" : lang === "en" ? "Care Instructions:" : lang === "ar" ? "تعليمات العناية:" : lang === "ja" ? "お手入れ方法:" : "세탁법:"}
                          </span>
                          <span className="block text-stone-900 dark:text-stone-100 leading-snug font-sans">{product.care_instruction || "Cuci manual"}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-stone-400 dark:text-stone-555 uppercase block mb-1">
                            {lang === "id" ? "Koleksi:" : lang === "en" ? "Collection:" : lang === "ar" ? "المجموعة:" : lang === "ja" ? "コレクション:" : "컬렉션:"}
                          </span>
                          <span className="block text-stone-900 dark:text-stone-100 font-sans">{product.collection || "Everyday Heritage"}</span>
                        </div>
                      </div>
                    )}

                    {product.category === "Craft" && (
                      <div className="grid grid-cols-2 gap-4 p-4 bg-[#FAF5F2] dark:bg-amber-950/10 border border-stone-150 dark:border-amber-900/20 rounded-xl font-mono text-xs text-amber-950 dark:text-amber-200">
                        <div>
                          <span className="text-[10px] text-stone-400 dark:text-stone-555 uppercase block mb-1">
                            {lang === "id" ? "Workshop:" : lang === "en" ? "Workshop:" : lang === "ar" ? "ورشة العمل:" : lang === "ja" ? "工房:" : "공방:"}
                          </span>
                          <span className="block text-stone-900 dark:text-stone-100 font-sans font-bold">{product.artisan || "Studio Tanah Raga"}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-stone-400 dark:text-stone-555 uppercase block mb-1">
                            {lang === "id" ? "Wilayah:" : lang === "en" ? "Region:" : lang === "ar" ? "المنطقة:" : lang === "ja" ? "地域:" : "지역:"}
                          </span>
                          <span className="block text-stone-900 dark:text-stone-100 font-sans font-bold">{product.region || "Yogyakarta"}</span>
                        </div>
                        <div className="col-span-2 border-t border-amber-900/10 pt-2.5">
                          <span className="text-[10px] text-stone-400 dark:text-stone-555 uppercase block mb-1">
                            {lang === "id" ? "Karakteristik:" : lang === "en" ? "Characteristics:" : lang === "ar" ? "الخصائص:" : lang === "ja" ? "特徴:" : "특징:"}
                          </span>
                          <span className="block text-stone-900 dark:text-stone-100 font-sans leading-relaxed italic">"{product.imperfection_note}"</span>
                        </div>
                      </div>
                    )}

                    {product.category === "Sustainable Goods" && (
                      <div className="p-4 bg-emerald-50/50 dark:bg-emerald-950/10 border border-emerald-100 dark:border-emerald-900/20 rounded-xl text-emerald-950 dark:text-emerald-200 font-sans text-xs">
                        <span className="font-mono text-[10px] text-emerald-800 dark:text-emerald-400 font-bold uppercase block mb-1.5">Impact</span>
                        <p className="leading-relaxed font-light">"{product.impact_note}"</p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "ingredients" && (
                  <div className="space-y-4">
                    {product.category === "Skincare" ? (
                      <div className="space-y-3">
                        <span className="block text-xs font-bold text-stone-900 dark:text-stone-100 uppercase tracking-wider">
                          {lang === "id" ? "Bahan-Bahan Aktif" : lang === "en" ? "Active Ingredients" : lang === "ar" ? "المكونات النشطة" : lang === "ja" ? "有効成分" : "활성 성분"}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {product.ingredients?.map((ing) => (
                            <span key={ing} className="bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-850 dark:text-stone-200 px-2.5 py-1 rounded text-xs font-mono">
                              {ing}
                            </span>
                          ))}
                        </div>
                        <div className="space-y-2 border-t border-stone-100 dark:border-stone-900 pt-3">
                          <p className="text-xs text-stone-600 dark:text-stone-400 font-medium">
                            {lang === "id" ? `⚠️ Cara Pakai: ${product.usage}` :
                             lang === "en" ? `⚠️ Usage Directions: ${product.usage}` :
                             lang === "ar" ? `⚠️ طريقة الاستخدام: ${product.usage}` :
                             lang === "ja" ? `⚠️ 使用方法: ${product.usage}` :
                             `⚠️ 사용법: ${product.usage}`}
                          </p>
                          <p className="text-xs text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/10 p-3 rounded-lg border border-rose-100 dark:border-rose-900/20 font-medium">
                            {lang === "id" ? `💡 Tempal: ${product.patch_test_note}` :
                             lang === "en" ? `💡 Patch Test: ${product.patch_test_note}` :
                             lang === "ar" ? `💡 اختبار الحساسية: ${product.patch_test_note}` :
                             lang === "ja" ? `💡 パッチテスト: ${product.patch_test_note}` :
                             `💡 패치 테스트: ${product.patch_test_note}`}
                          </p>
                        </div>
                      </div>
                    ) : product.category === "Herbal Wellness" ? (
                      <div className="space-y-3">
                        <span className="block text-xs font-bold text-stone-900 dark:text-stone-100 uppercase tracking-wider">
                          {lang === "id" ? "Kandungan Alami" : lang === "en" ? "Natural Ingredients" : lang === "ar" ? "المكونات الطبيعية" : lang === "ja" ? "天然成分" : "천연 성분"}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {product.ingredients?.map((ing) => (
                            <span key={ing} className="bg-amber-50 dark:bg-amber-950/10 border border-amber-200 dark:border-amber-900/20 text-amber-900 dark:text-amber-200 px-2.5 py-1 rounded text-xs font-mono">
                              {ing}
                            </span>
                          ))}
                        </div>
                        <div className="space-y-2 border-t border-stone-100 dark:border-stone-900 pt-3 text-stone-600 dark:text-stone-400 font-medium">
                          <p>
                            {lang === "id" ? `🍵 Penyajian: ${product.serving_suggestion}` :
                             lang === "en" ? `🍵 Serving Suggestion: ${product.serving_suggestion}` :
                             lang === "ar" ? `🍵 طريقة التقديم: ${product.serving_suggestion}` :
                             lang === "ja" ? `🍵 お召し上がり方: ${product.serving_suggestion}` :
                             `🍵 음용법: ${product.serving_suggestion}`}
                          </p>
                          <p>
                            {lang === "id" ? `⚠️ Kontraindikasi: ${product.contraindication}` :
                             lang === "en" ? `⚠️ Contraindications: ${product.contraindication}` :
                             lang === "ar" ? `⚠️ موانع الاستعمال: ${product.contraindication}` :
                             lang === "ja" ? `⚠️ 使用上の注意: ${product.contraindication}` :
                             `⚠️ 금기사항: ${product.contraindication}`}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <span className="block text-xs font-bold text-stone-900 dark:text-stone-100 uppercase tracking-wider">
                          {lang === "id" ? "Bahan & Uji Kualitas" : "Materials & Quality Tests"}
                        </span>
                        <div className="p-4 bg-stone-50 dark:bg-stone-900/40 border border-stone-200 dark:border-stone-850 rounded-xl space-y-2 text-xs">
                          <p>
                            <strong className="text-stone-900 dark:text-stone-100">{lang === "id" ? "Komposisi Utama:" : "Core Material:"}</strong>{" "}
                            <span className="text-stone-700 dark:text-stone-300">
                              {product.material || (product.category === "Craft" ? "Tanah Liat & Mineral Alami" : "Premium Organic Fibers")}
                            </span>
                          </p>
                          <p className="leading-relaxed">
                            <strong className="text-stone-900 dark:text-stone-100">{lang === "id" ? "Hasil Uji Durabilitas:" : "Durability Test:"}</strong>{" "}
                            <span className="text-stone-600 dark:text-stone-400">
                              {product.category === "Fashion"
                                ? (lang === "id" ? "Lolos uji penyusutan benang (<1.5%), jahitan ganda tahan tarikan tinggi, serta sertifikasi anti-luntur standar ekspor." : "Certified against fabric shrinkage (<1.5%) and high-tension seam-stretch tests.")
                                : product.category === "Craft"
                                ? (lang === "id" ? "Lolos uji kekuatan pembakaran kiln bersuhu tinggi (1200°C) dan bersertifikasi aman pangan (food-safe glaze)." : "Fired at 1200°C stoneware standard. Certified lead-free and cadmium-free food-safe glaze.")
                                : (lang === "id" ? "Tersertifikasi 100% ramah lingkungan, bebas plastik/kimia toksik, serta lulus uji biodegradabilitas mandiri." : "100% eco-friendly, biodegradable, and certified free of toxic chemical traces.")}
                            </span>
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "legal" && (
                  <div className="space-y-3">
                    <span className="block text-xs font-bold text-stone-900 dark:text-stone-100 uppercase tracking-wider">
                      {lang === "id" ? "Sertifikat Resmi" : lang === "en" ? "Official Certifications" : lang === "ar" ? "الشهادات الرسمية" : lang === "ja" ? "公式認証" : "공식 인증"}
                    </span>
                    <div className="p-4 bg-stone-50 dark:bg-stone-900/40 border border-stone-200 dark:border-stone-850 rounded-xl space-y-2.5 text-xs text-stone-700 dark:text-stone-300">
                      <div className="flex items-center gap-2 mb-1.5">
                        <FileCheck className="w-5 h-5 text-emerald-600" />
                        <span className="font-mono text-xs font-black text-stone-900 dark:text-stone-100 tracking-wider">
                          {lang === "id" ? "KEPATUHAN AKTIF" : lang === "en" ? "ACTIVE COMPLIANCE" : lang === "ar" ? "الامتثال النشط" : lang === "ja" ? "コンプライアンス遵守" : "적법성 인증"}
                        </span>
                      </div>
                      {product.bpom_number && (
                        <p className="flex items-center gap-2"><strong>BPOM RI:</strong> <span className="font-mono bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-2 py-0.5 rounded text-xs font-bold text-stone-900 dark:text-stone-100 shadow-3xs">{product.bpom_number}</span></p>
                      )}
                      {product.halal_certificate && (
                        <p className="flex items-center gap-2"><strong>Halal MUI:</strong> <span className="font-mono bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-2 py-0.5 rounded text-xs font-bold text-stone-900 dark:text-stone-100 shadow-3xs">{product.halal_certificate}</span></p>
                      )}
                      {product.legal_number && (
                        <p className="flex items-center gap-2"><strong>PIRT:</strong> <span className="font-mono bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-2 py-0.5 rounded text-xs font-bold text-stone-900 dark:text-stone-100 shadow-3xs">{product.legal_number}</span></p>
                      )}
                      <p><strong>Batch:</strong> <span className="font-mono text-stone-600 dark:text-stone-400 font-bold">{product.batch_code || "N/A - Limited"}</span></p>
                    </div>
                  </div>
                )}

                {activeTab === "reviews" && (
                  <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                    {productReviews.length === 0 ? (
                      <p className="text-xs text-stone-400 italic">
                        {lang === "id" ? "Belum ada ulasan untuk batch spesifik ini." :
                         lang === "en" ? "No reviews for this specific batch yet." :
                         lang === "ar" ? "لا توجد آراء لهذه الدفعة المحددة بعد." :
                         lang === "ja" ? "このバッチに対するレビューはまだありません。" :
                         "이 제품 배치에 대한 등록된 리뷰가 아직 없습니다."}
                      </p>
                    ) : (
                      productReviews.map((rev, idx) => (
                        <div key={idx} className="bg-stone-50/80 dark:bg-stone-900/40 p-3.5 border rounded-xl border-stone-150 dark:border-stone-850">
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className="font-bold text-stone-900 dark:text-stone-100 text-xs">{rev.customer}</span>
                            <div className="flex text-amber-550 gap-0.5">
                              {Array.from({ length: Math.floor(rev.rating || 5) }).map((_, i) => (
                                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                              ))}
                            </div>
                          </div>
                          <p className="text-xs text-stone-600 dark:text-stone-400 italic font-light">"{rev.review}"</p>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Sizes & Colors Grid Selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-b border-stone-100 dark:border-stone-900 py-6">
              {product.size && product.size.length > 0 && (
                <div className="space-y-2">
                  <span className="block text-[10px] font-mono font-bold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                    {lang === "id" ? "PILIH UKURAN:" : lang === "en" ? "CHOOSE SIZE:" : lang === "ar" ? "اختر المقاس:" : lang === "ja" ? "サイズを選択:" : "사이즈 선택:"}
                  </span>
                  <div className="flex gap-2">
                    {product.size.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`w-10 h-10 border rounded-xl flex items-center justify-center text-xs font-black font-mono transition-all cursor-pointer shadow-3xs ${
                          selectedSize === sz
                            ? "bg-stone-900 text-white border-stone-900 dark:bg-stone-100 dark:text-stone-950 dark:border-stone-100"
                            : "border-stone-250 dark:border-stone-800 text-stone-800 dark:text-stone-200 hover:border-stone-900 dark:hover:border-stone-100 bg-white dark:bg-stone-900"
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {product.color && product.color.length > 0 && (
                <div className="space-y-2">
                  <span className="block text-[10px] font-mono font-bold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                    {lang === "id" ? "PILIH WARNA:" : lang === "en" ? "CHOOSE COLOR:" : lang === "ar" ? "اختر اللون:" : lang === "ja" ? "カラーを選択:" : "컬러 선택:"}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.color.map((cl) => (
                      <button
                        key={cl}
                        onClick={() => setSelectedColor(cl)}
                        className={`px-3 py-1.5 border rounded-full text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer shadow-3xs ${
                          selectedColor === cl
                            ? "bg-stone-900 text-white border-stone-900 dark:bg-stone-100 dark:text-stone-950 dark:border-stone-100"
                            : "border-stone-250 dark:border-stone-800 text-stone-750 dark:text-stone-200 hover:border-stone-900 dark:hover:border-stone-100 bg-white dark:bg-stone-900"
                        }`}
                      >
                        {cl}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Pricing & Checkout Block with Qty */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 bg-stone-50 dark:bg-stone-900/30 p-5 rounded-2xl border border-stone-200/60 dark:border-stone-900/60">
              
              {/* Quantity Widget */}
              <div className="flex items-center justify-between sm:justify-start border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 rounded-xl overflow-hidden shadow-3xs self-start sm:self-auto shrink-0 w-full sm:w-auto">
                <button
                  onClick={() => setSelectedQty(Math.max(1, selectedQty - 1))}
                  className="px-4 py-3 text-xs font-bold hover:bg-stone-100 dark:hover:bg-stone-900 transition-all cursor-pointer text-stone-800 dark:text-stone-200 border-r border-stone-200 dark:border-stone-800"
                >
                  -
                </button>
                <span className="px-6 font-mono text-sm font-black text-stone-900 dark:text-white">{selectedQty}</span>
                <button
                  onClick={() => setSelectedQty(selectedQty + 1)}
                  className="px-4 py-3 text-xs font-bold hover:bg-stone-100 dark:hover:bg-stone-900 transition-all cursor-pointer text-stone-800 dark:text-stone-200 border-l border-stone-200 dark:border-stone-800"
                >
                  +
                </button>
              </div>

              {/* Main Buttons */}
              <div className="flex items-center gap-3 w-full">
                <button
                  onClick={() => {
                    onAddToCart(product, selectedQty, selectedSize || undefined, selectedColor || undefined);
                    onClose();
                  }}
                  className={`flex-1 py-3.5 px-6 text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2.5 transition-all cursor-pointer rounded-xl shadow-md ${
                    currentTemplate.primaryColor
                  } dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400 dark:border-amber-500`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>
                    {product.preorder ? "Pre-Order" :
                     lang === "id" ? "+ Keranjang" :
                     lang === "en" ? "+ Add to Cart" :
                     lang === "ar" ? "+ أضف للسلة" :
                     lang === "ja" ? "+ カートに追加" :
                     "+ 장바구니"}
                  </span>
                </button>

                <button
                  onClick={handleWhatsAppInquiry}
                  className="py-3.5 px-5 text-xs font-bold tracking-widest uppercase border border-stone-300 dark:border-stone-700 hover:border-stone-900 dark:hover:border-stone-100 bg-white dark:bg-stone-900 hover:bg-stone-50 dark:hover:bg-stone-800 rounded-xl text-stone-800 dark:text-stone-200 flex items-center justify-center gap-2 cursor-pointer transition-all shadow-3xs"
                >
                  <span>
                    {lang === "id" ? "Tanya WA" :
                     lang === "en" ? "WhatsApp" :
                     lang === "ar" ? "واتساب" :
                     lang === "ja" ? "LINE/WA" :
                     "카카오/WA"}
                  </span>
                </button>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
