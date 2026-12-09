import { Navigate, useParams } from "react-router-dom";
import DishMeal from "./DishMeal.jsx";

// المنيو بقى الـ API بس، فالمسار بيقبل أرقام الأطباق اللايف.
// أي رابط قديم لطبق من مطبخنا بيرجع للمنيو بدل ما يقع على صفحة فاضية.
export default function DishRoute() {
  const { slug } = useParams();
  if (!/^\d+$/.test(slug || "")) return <Navigate to="/menu" replace />;
  return <DishMeal id={slug} />;
}
