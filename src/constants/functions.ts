export function getDogsAge(birthDate: Date, referenceDate = new Date()) {
  const birth = new Date(birthDate);
  const now = new Date(referenceDate);

  if (Number.isNaN(birth.getTime()) || Number.isNaN(now.getTime())) {
    throw new Error("Invalid Date Provided");
  }

  // ? Get the year, month, days values
  let years = now.getFullYear() - birth.getFullYear(); // ! Needs a borrowing done
  let months = now.getMonth() - birth.getMonth(); // ! Needs a borrowing done
  let days = now.getDate() - birth.getDate();

  if (days < 0) {
    months -= 1;
    const PrevMonthDays = new Date(
      now.getFullYear(),
      now.getMonth(),
      0,
    ).getDate(); // * Please Work!
    days += PrevMonthDays;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const weeks = Math.floor(days / 7);
  const remainingDays = days % 7;

  return {
    years,
    months,
    weeks,
    days: remainingDays,
    totalDaysRemainder: days,
  };
}

// ? These lines are for testing only - TODO: Delete before deployment!
// ! Delete from here
// const dob1 = new Date(2024, 9, 9);
// const dob2 = new Date(2025, 7, 16);
// const dob3 = new Date(2026, 10, 30);

// const ref = new Date(2026, 11, 1);

// console.log(getDogsAge(dob1, ref));
// console.log(getDogsAge(dob2, ref));
// console.log(getDogsAge(dob3, ref));
//  ! Delete until here
