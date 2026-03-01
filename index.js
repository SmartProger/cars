const select = document.querySelector("select");
const pBrand = document.querySelector(".brand");
const pPrice = document.querySelector(".price");

const getCars = () => {
  fetch("cars.json")
    .then((res) => res.json())
    .then((carsObj) => {
      carsObj.cars.forEach((car) => {
        const option = document.createElement("option");
        option.textContent = car.brand;
        select.append(option);
      });
    })
    .catch((error) => {
      alert("Не удалось получить список машин!");
      console.log(error.message);
    });
};

getCars();

select.addEventListener("change", () => {
  fetch("cars.json")
    .then((res) => res.json())
    .then((carsObj) => {
      carsObj.cars.find((car) => {
        if (car.brand === select.options[select.selectedIndex].textContent) {
          pBrand.textContent = `Тачка ${car.brand} ${car.model}`;
          pPrice.textContent = `Цена: ${car.price} $`;
        } else if (select.selectedIndex === 0) {
          pBrand.textContent = "Выберите машину";
          pPrice.textContent = "";
        }
      });
    })
    .catch((error) => {
      alert("Не удалось загрузить этот авто!");
      console.log(error.message);
    });
});
