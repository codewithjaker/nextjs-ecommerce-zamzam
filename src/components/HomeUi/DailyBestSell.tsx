import Card from "@/components/common/Card";
import { Product } from "@/types/home";

const DailyBestSell = ({ featureProducts }: { featureProducts: Product[] }) => {
    return (
        <div className="max-w-[98%] mx-auto pt-5 md:bg-white bg-yellow-600/35 rounded-t-4xl p-2">
            <h1 className="text-2xl font-bold text-black ml-3 md:mb-6">Daily Best Sells</h1>

            <div className="  grid grid-cols-2  md:grid-cols-3 lg:grid-cols-5 gap-3 items-center justify-items-center my-3 md:my-10">
                {featureProducts?.slice(0,10).map((item, idx) => <Card key={idx} item={item}></Card>)}
            </div>
        </div>
    );
};

export default DailyBestSell;