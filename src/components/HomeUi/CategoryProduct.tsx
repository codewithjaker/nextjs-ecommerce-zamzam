// components/ProductTabs.tsx
import { Product } from '@/types/home';
import Link from 'next/link';
import { FaStar } from 'react-icons/fa';
import ProductImage from '../common/ProductImage';


const ProductTabs = ({ trendingProducts, newarrivalProducts, featureProducts }: { trendingProducts: Product[], newarrivalProducts: Product[], featureProducts: Product[] }) => {

    const tabs = [
        {
            title: 'Trending Products',
            products: trendingProducts,
        },
        {
            title: 'New Arrival Products',
            products: newarrivalProducts,
        },
        {
            title: 'Feature Products',
            products: featureProducts
        }
    ];









    return (
        <section className="py-10  ml-1">
            <div className="max-w-[98%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center items-center">
                {tabs.map((tab, index) => (
                    <div key={index}>
                        <h3 className="text-2xl font-semibold mb-2 border-b-2 text-center border-green-200 md:inline-block pb-1">{tab.title}</h3>
                        <div className="space-y-4 mt-4">
                            {tab.products?.slice(0, 5).map((product, idx) => (
                                <Link href={`/details?title=${product?.name
                                    .toLowerCase()
                                    .replace(/[^a-z0-9]+/g, '-')
                                    .replace(/^-+|-+$/g, '')
                                    .replace(/-+/g, '-')
                                    .replace(/ & |, |\s+/g, '-')}&pId=${product?.id}&slug=${product?.product_detail?.slug}`} key={idx} className="flex items-center gap-4">
                                    <div className="w-24 h-24 bg-gray-100 rounded-md overflow-hidden relative">
                                        <ProductImage
                                            product={product.product_images?.[0]?.path || ''}
                                            width={180}
                                            height={120}
                                            className="rounded-xl  object-cover"
                                        />
                                    </div>
                                    <div>
                                        <p className="text-[16px] font-medium text-gray-800">{product.name}</p>
                                        {/* <div className="flex items-center text-yellow-500 text-xs">
                                            {[...Array(5)].map((_, i) => (
                                                <FaStar key={i} className={i < 4 ? '' : 'text-gray-300'} />
                                            ))}
                                            <span className="ml-2 text-gray-500">(4.0)</span>
                                        </div> */}
                                        <div className="text-sm mt-1">
                                            <span className="text-yellow-600 font-semibold">{product?.product_detail?.sale_price}&nbsp;{product?.product_detail?.currency_code}</span>

                                            {
                                                product?.product_detail?.sale_price !== product?.product_detail?.regular_price && <span className="ml-2 line-through text-gray-400">{product?.product_detail?.regular_price}&nbsp;{product?.product_detail?.currency_code}</span>
                                            }

                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProductTabs;
