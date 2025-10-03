import {
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Typography,
} from "@mui/material";

export default function FoodCard() {
  return (
    <Card sx={{ maxWidth: 345, margin: 1, borderRadius: 2 }}>
      <CardMedia
        component="img"
        height="150"
        image="/pizza.jpg"
        alt="Pizza"
        sx={{
          objectFit: "contain",
        }}
      />
      <CardActionArea
        sx={{ display: "flex", flexDirection: "column", cursor: "pointer" }}
      >
        <CardContent>
          <Typography gutterBottom variant="h6" component="div">
            Pizza
          </Typography>
          <Typography variant="subtitle2" color="text.secondary">
            Pizza Company
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Delicious pizza with cheese and tomato sauce
          </Typography>
          <Typography variant="body1" color="text.secondary">
            $10.00
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
