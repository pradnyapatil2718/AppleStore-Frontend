function CartReducer(state, action) {

    switch (action.type) {

        case "LoadCart":
            return action.payload

        case "Increase":
            return state.map(item => {
                if (Number(item.CartId) === Number(action.payload)) {

                    if (Number(item.Quantity) >= Number(item.ProductQuantity)) {
                        return item
                    }

                    return {
                        ...item,
                        Quantity: Number(item.Quantity) + 1
                    }
                }

                return item
            })

        case "Decrease":
            return state.map(item =>
                Number(item.CartId) === Number(action.payload)
                    ? {
                        ...item,
                        Quantity: Math.max(
                            1,
                            Number(item.Quantity) - 1
                        )
                    }
                    : item
            )

        case "Remove":
            return state.filter(
                item => Number(item.CartId) !== Number(action.payload)
            )

        case "Clear":
            return []

        default:
            return state
    }
}

export default CartReducer