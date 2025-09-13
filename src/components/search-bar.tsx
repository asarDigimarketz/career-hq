import React from "react";
import { useHistory } from "react-router-dom";
import {
  Input,
  Button,
  Select,
  SelectItem,
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { label } from "framer-motion/client";

interface SearchBarProps {
  variant?: "default" | "hero";
}

export const SearchBar: React.FC<SearchBarProps> = ({
  variant = "default",
}) => {
  const history = useHistory();
  const [isOpen, setIsOpen] = React.useState(false);
  const [searchParams, setSearchParams] = React.useState({
    country: "",
    course: "",
  });

  const countries = [
    { label: "United States", value: "usa" },
    { label: "United Kingdom", value: "uk" },
    { label: "Canada", value: "canada" },
    { label: "Australia", value: "australia" },
    { label: "Germany", value: "germany" },
    { label: "New Zealand", value: "new-zealand" },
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
  ];

  const handleSearch = () => {
    if (searchParams.country) {
      history.push(`/study-abroad/${searchParams.country}`);
    } else {
      history.push("/study-abroad");
    }
    setIsOpen(false);
  };

  const handleSelectChange = (value: string, name: string) => {
    setSearchParams((prev) => ({ ...prev, [name]: value }));
  };

  if (variant === "hero") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="bg-white rounded-lg p-4 shadow-lg border border-default-200 w-full max-w-9xl mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Select
            label="Country"
            placeholder="Select country"
            selectedKeys={searchParams.country ? [searchParams.country] : []}
            onChange={(e) => handleSelectChange(e.target.value, "country")}
            startContent={
              <Icon icon="lucide:globe" className="text-default-400" />
            }
          >
            {countries.map((country) => (
              <SelectItem key={country.value} value={country.value}>
                {country.label}
              </SelectItem>
            ))}
          </Select>

          <Select
            label="Course"
            placeholder="Select course"
            selectedKeys={searchParams.course ? [searchParams.course] : []}
            onChange={(e) => handleSelectChange(e.target.value, "course")}
            startContent={
              <Icon icon="lucide:book-open" className="text-default-400" />
            }
          >
            {courses.map((course) => (
              <SelectItem key={course.value} value={course.value}>
                {course.label}
              </SelectItem>
            ))}
          </Select>

          <Button
            color="primary"
            className="w-full h-full"
            onPress={handleSearch}
            startContent={<Icon icon="lucide:search" />}
          >
            Search
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="w-full max-w-md">
      <Popover isOpen={isOpen} onOpenChange={setIsOpen} placement="bottom">
        <PopoverTrigger>
          <Input
            placeholder="Search countries or courses..."
            startContent={
              <Icon icon="lucide:search" className="text-default-400" />
            }
            endContent={
              <Button
                isIconOnly
                variant="light"
                size="sm"
                onPress={() => setIsOpen(true)}
              >
                <Icon icon="lucide:sliders" className="text-default-500" />
              </Button>
            }
            className="w-full"
          />
        </PopoverTrigger>
        <PopoverContent className="w-[300px] p-4">
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Advanced Search</h3>

            <Select
              label="Country"
              placeholder="Select country"
              selectedKeys={searchParams.country ? [searchParams.country] : []}
              onChange={(e) => handleSelectChange(e.target.value, "country")}
              size="sm"
            >
              {countries.map((country) => (
                <SelectItem key={country.value} value={country.value}>
                  {country.label}
                </SelectItem>
              ))}
            </Select>

            <Select
              label="Course"
              placeholder="Select course"
              selectedKeys={searchParams.course ? [searchParams.course] : []}
              onChange={(e) => handleSelectChange(e.target.value, "course")}
              size="sm"
            >
              {courses.map((course) => (
                <SelectItem key={course.value} value={course.value}>
                  {course.label}
                </SelectItem>
              ))}
            </Select>

            <Button
              color="primary"
              size="sm"
              className="w-full"
              onPress={handleSearch}
            >
              Search
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};
