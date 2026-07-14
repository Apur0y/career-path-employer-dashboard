
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";



// components/PlanSummaryCard.tsx
interface PlanSummaryProps {
    planName: string;
    price: number;
    permissions: string[];
    roleName: string
}

const PlanSummaryCard: React.FC<PlanSummaryProps> = ({ planName, price, permissions, roleName }) => {


    const handlePayment = () => {
        console.log("You clicked on Next")
    }

    return (
        <div>


            <h1 className="text-3xl md:text-5xl font-semibold">Plan Summary Card</h1>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mt-7 md:mt-12 w-full">
                <div className="md:w-2/3 flex flex-col border border-gray-50 lg:flex-row gap-6 w-max-[778px]rounded-xl">
                    {/* Plan Details Section */}
                    <div className="bg-white p-6 rounded-lg shadow w-full">
                        <h3 className=" md:text-2xl  font-semibold text-subtitle">{roleName}</h3>
                        <h2 className="text-2xl md:text-5xl font-semibold py-2 ">{planName}</h2>
                        <p className="text-3xl md:text-5xl font-bold text-primary mt-2">€{price.toFixed(2)} <span className="text-base text-subtitle font-normal">/month</span> </p>
                        <p className="text-sm text-gray-500 mb-4 w-2"></p>
                        <hr className="text-sm text-gray-200 " />
                        <h3 className="text-lg font-semibold text-gray-700 mb-2">Permissions:</h3>
                        <ul className="  text-gray-700 space-y-4">
                            {permissions.map((perm, index) => (
                                <li key={index} className="flex items-start gap-2">
                                    <FaCheckCircle className="text-green-500 mt-1" />
                                    <span>{perm}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>


                <div className="md:w-1/3 bg-white p-6 h-full rounded-lg shadow border space-y-3 border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-700">Payment Medium</h3>
                    <p className="text-gray-600 mt-1">You can change your plan at any time.</p>
                        <p className="text-3xl md:text-5xl font-bold text-primary mt-2">€{price.toFixed(2)} <span className="text-base text-subtitle font-normal">/month</span> </p>

                    <Link to="/dashboard/job-posting/new-job/billing-info"
                        onClick={() => handlePayment}
                        className="w-full px-4 py-2 bg-primary text-white rounded-md hover:bg-scheer-primary transition flex items-center justify-center gap-2 hover:bg-green-700 cursor-pointer">
                        Next <FaArrowRight/>
                    </Link>
                </div>
            </div>



        </div>

    );
};

export default PlanSummaryCard;