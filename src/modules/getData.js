const getData = () => {
  return fetch("https://myozon-f19af-default-rtdb.firebaseio.com/goods.json")
    .then((response) => {
    return response.json()
  });
}

export default getData;
