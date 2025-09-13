import React from "react";
import {
  Card,
  CardBody,
  Input,
  Button,
  Select,
  SelectItem,
  Textarea,
  Checkbox,
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

interface EnquiryFormProps {
  variant?: "default" | "compact";
  title?: string;
  subtitle?: string;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  variant = "default",
  title = "Get Expert Guidance",
  subtitle = "Fill out the form below and our education consultants will get back to you within 24 hours.",
}) => {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    course: "",
    message: "",
    agreeToTerms: false,
  });

  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value: string, name: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (isSelected: boolean) => {
    setFormData((prev) => ({ ...prev, agreeToTerms: isSelected }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Reset form after showing success message
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: "",
          email: "",
          phone: "",
          country: "",
          course: "",
          message: "",
          agreeToTerms: false,
        });
      }, 3000);
    }, 1500);
  };

  const countries = [
    { label: "United States", value: "usa" },
    { label: "United Kingdom", value: "uk" },
    { label: "Canada", value: "canada" },
    { label: "Australia", value: "australia" },
    { label: "Germany", value: "germany" },
    { label: "Ireland", value: "ireland" },
    { label: "France", value: "france" },
  ];

  const courses = [
    { label: "Business Management", value: "business" },
    { label: "Computer Science", value: "cs" },
    { label: "Engineering", value: "engineering" },
    { label: "Medicine", value: "medicine" },
    { label: "Arts & Humanities", value: "arts" },
    { label: "Law", value: "law" },
    { label: "Other", value: "other" },
  ];

  return (
    <Card className="border border-default-200">
      <CardBody className={variant === "compact" ? "p-4" : "p-6"}>
        {!isSubmitted ? (
          <>
            <div className="mb-6">
              <h3
                className={`font-semibold ${
                  variant === "compact" ? "text-lg" : "text-xl"
                } mb-2`}
              >
                {title}
              </h3>
              <p className="text-foreground-500">{subtitle}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Full Name"
                placeholder="Enter your full name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                isRequired
                startContent={
                  <Icon icon="lucide:user" className="text-default-400" />
                }
              />

              <Input
                label="Email"
                placeholder="Enter your email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                isRequired
                startContent={
                  <Icon icon="lucide:mail" className="text-default-400" />
                }
              />

              <Input
                label="Phone Number"
                placeholder="Enter your phone number"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                isRequired
                startContent={
                  <Icon icon="lucide:phone" className="text-default-400" />
                }
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                  label="Preferred Country"
                  placeholder="Select country"
                  selectedKeys={formData.country ? [formData.country] : []}
                  onChange={(e) =>
                    handleSelectChange(e.target.value, "country")
                  }
                >
                  {countries.map((country) => (
                    <SelectItem key={country.value} value={country.value}>
                      {country.label}
                    </SelectItem>
                  ))}
                </Select>

                <Select
                  label="Course Interest"
                  placeholder="Select course"
                  selectedKeys={formData.course ? [formData.course] : []}
                  onChange={(e) => handleSelectChange(e.target.value, "course")}
                >
                  {courses.map((course) => (
                    <SelectItem key={course.value} value={course.value}>
                      {course.label}
                    </SelectItem>
                  ))}
                </Select>
              </div>

              <Textarea
                label="Message"
                placeholder="Tell us about your requirements"
                name="message"
                value={formData.message}
                onChange={handleChange}
                minRows={3}
              />

              <Checkbox
                isSelected={formData.agreeToTerms}
                onValueChange={handleCheckboxChange}
                size="sm"
                className="mb-2"
              >
                <span className="text-small">
                  I agree to the{" "}
                  <a href="/terms" className="text-primary">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="/privacy" className="text-primary">
                    Privacy Policy
                  </a>
                </span>
              </Checkbox>

              <Button
                type="submit"
                color="primary"
                className="w-full font-medium"
                isLoading={isSubmitting}
                isDisabled={isSubmitting || !formData.agreeToTerms}
                startContent={!isSubmitting && <Icon icon="lucide:send" />}
              >
                Submit Enquiry
              </Button>
            </form>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-8"
          >
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mb-4">
              <Icon icon="lucide:check" className="text-success text-2xl" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Thank You!</h3>
            <p className="text-center text-foreground-500 mb-4">
              Your enquiry has been submitted successfully. Our team will
              contact you shortly.
            </p>
          </motion.div>
        )}
      </CardBody>
    </Card>
  );
};
