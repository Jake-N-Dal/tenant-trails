import { render, screen } from "@testing-library/react";
import ReviewCard from "../components/ReviewCard";

test("renders review", () => {
  render(
    <ReviewCard
      review={{
        user: "Jake",
        rating: 5,
        comment: "Great place"
      }}
    />
  );

  expect(screen.getByText("Great place")).toBeInTheDocument();
});