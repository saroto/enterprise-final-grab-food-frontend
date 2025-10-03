import Grid from "@mui/material/Grid2";
import FoodCard from "./components/foodCard";
export default function FoodDashboard() {
  return (
    <Grid container spacing={2} sx={{ padding: 2 }}>
      <Grid size={2.4}>
        <FoodCard />
      </Grid>
      <Grid size={2.4}>
        <FoodCard />
      </Grid>
      <Grid size={2.4}>
        <FoodCard />
      </Grid>
      <Grid size={2.4}>
        <FoodCard />
      </Grid>
      <Grid size={2.4}>
        <FoodCard />
      </Grid>
    </Grid>
  );
}
