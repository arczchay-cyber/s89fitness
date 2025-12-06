const item = {
    title: "Phone",
    fulPrice: 100,
    calculatePrice (diccounPercent = 0) {
        console.log(this.fulPrice - diccounPercent/100 * this.fulPrice);
    }
}
item.calculatePrice()
