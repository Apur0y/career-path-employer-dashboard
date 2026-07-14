import { useGetSubscirptionPlansQuery } from "../../../redux/features/Subscription/subscriptionSlice";
import JobManagement from "../jobmanagement/JobManagement";
import LoginUserChart from "./LoginUserChart";
import RecentApplyCard from "./RecentApply";
import Statistics from "./Statistics";
// import TransactionHistory from "./TransactionHistory";


export default function Overview({ title }: { title: string }) {
    const { data, error, isLoading, isFetching } = useGetSubscirptionPlansQuery({});

  if (isLoading || isFetching) {
    return <p>Loading subscription plans...</p>;
  }

  if (error instanceof Error) {
    return <p>Error fetching subscription plans: {error.message}</p>;
  }

  console.log(title)
  console.log(data?.data, "Subscription Plans Data");
  return (
    <div className="space-y-6 ">
      <Statistics />
      <div className="flex flex-col md:flex-row gap-6">
        <LoginUserChart />
        <RecentApplyCard />
      </div>

      <div className="relative">
        {/* <div className="absolute top-5 md:top-10 right-0">
          <button className='underline'>See More</button>
        </div> */}
        <JobManagement option="See More" />

      </div>

      {/* <TransactionHistory /> */}

    </div>
  )
}
