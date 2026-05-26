import Navbar from "@/components/navbar/Navbar";
import { Toaster } from "react-hot-toast";


export const metadata = {
    title: 'Teknocart Store - Buy or Sell Your Tech Products with Ease',
    Description: 'An online marketplace for buying and selling tech products'
}

export default function TeknocartStoreLayout({children}) {

    return(
        <div className="min-h-full flex flex-col">
            <div className="flex-1">
                <Navbar />
                {children}
            </div>
            <Toaster position="bottom-right" />
        </div>
    )
}