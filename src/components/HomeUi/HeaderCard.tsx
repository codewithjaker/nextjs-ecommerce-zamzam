import { OfferPage } from "@/types/home";
import Link from 'next/link';

interface HeaderCardProps {
    offers: OfferPage[];
}

const HeaderCard = ({ offers }: HeaderCardProps) => {
    const typeOffers = offers.filter(o => o.offer_type === 5);
    const lastTwo = typeOffers.slice(-2);

    return (
        <div className="hidden lg:block">
            {lastTwo.map((item) => (
                <Link
                    key={item.id}
                    href={`/offer?title=${item.title}&ofId=${item.id}`}
                >
                    <div
                        className="w-[350px] h-[250px] border bg-cover bg-no-repeat bg-center rounded-2xl  flex justify-end items-end"
                        style={{
                            backgroundImage: `url('${process.env.NEXT_PUBLIC_IMAGE_PATH}/${item.banner ?? "/images/iphone.jpg"}')`
                        }}
                    >
                        {/* Optional Buy Button */}
                        {/* <button className="px-1 py-1 cursor-pointer bg-[#3BB77E] text-white m-3 rounded">Buy Now</button> */}
                    </div>
                </Link>
            ))}
        </div>
    );
};

export default HeaderCard;
