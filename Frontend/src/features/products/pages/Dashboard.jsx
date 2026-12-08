import { useEffect } from "react";
import { useProduct } from "../hook/useProduct";
import { useSelector } from "react-redux";

const Dashboard = () => {
    const { handleGetSellerProduct } = useProduct();
    const sellerProducts = useSelector(state => state.product.sellerProducts);
    console.log(sellerProducts);
    useEffect(() => {
        handleGetSellerProduct();
    }, [])


    return (
        <div>
            <h1>Dashboard</h1>
            <div></div>
        </div>
    );
};

export default Dashboard;