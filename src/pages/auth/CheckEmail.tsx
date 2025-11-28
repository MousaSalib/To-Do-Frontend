import Card from "@/components/Card";
const CheckEmail = () => {
  return (
    <Card>
      <h2 className="text-2xl font-bold text-center mb-4 text-white">
        Check Your Email
      </h2>
      <p className="text-center text-gray-300">
        If your email is registered, you'll receive a link to reset your
        password. Please check your inbox or spam folder.
      </p>
    </Card>
  );
};

export default CheckEmail;
