import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(request) {
    try {
        const { items } = await request.json();

        const lineItems = items.map((item) => ({
            price_data: {
                currency: "usd",
                product_data: {
                    name: item.name,
                    images: [item.cover ? `${process.env.NEXT_PUBLIC_APP_URL}${item.cover}` : undefined].filter(Boolean),
                },
                unit_amount: Math.round(item.price * 100),
            },
            quantity: item.quantity || 1,
        }));

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            line_items: lineItems,
            mode: "payment",
            success_url: `${process.env.NEXT_PUBLIC_APP_URL}/store/success`,
            cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/store/cart?canceled=true`,
        });

        return Response.json({ url: session.url });
    } catch (error) {
        console.error("Checkout error:", error.message);
        console.error("Error details:", error);
        return Response.json({ error: error.message }, { status: 500 });
    }
}
