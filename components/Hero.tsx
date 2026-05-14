import Link from "next/link";

const Hero = () => {
  return (
    <div className="relative bg-gray-50 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center">
        
        {/* بخش متن‌ها */}
        <div className="flex-1 text-center lg:text-right">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
            بهترین محصولات رو <span className="text-blue-600">اینجا</span> پیدا کن
          </h1>
          <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg md:mt-5 md:text-xl">
            جدیدترین کلکسیون سال ۲۰۲۶ با تخفیف‌های استثنایی برای شما که به استایل خود اهمیت می‌دهید.
          </p>
          <div className="mt-8 flex justify-center lg:justify-start gap-4">
            <Link
              href="/products"
              className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition"
            >
              همین حالا بخر
            </Link>
            <Link
              href="/categories"
              className="px-8 py-3 bg-white text-blue-600 border border-blue-600 font-medium rounded-lg hover:bg-blue-50 transition"
            >
              دسته‌بندی‌ها
            </Link>
          </div>
        </div>

        {/* بخش تصویر (فعلاً یک کادر رنگی تا عکس اصلی رو بذاریم) */}
        <div className="flex-1 mt-12 lg:mt-0 w-full flex justify-center">
          <div className="w-72 h-72 sm:w-96 sm:h-96 bg-blue-100 rounded-3xl rotate-3 flex items-center justify-center border-2 border-blue-200 shadow-xl">
             <span className="text-blue-400 font-bold -rotate-3 text-lg">تصویر محصول</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Hero;