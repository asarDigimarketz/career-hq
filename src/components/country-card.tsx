import React from "react";
import { Link } from "react-router-dom";
import { Card, CardBody, Button } from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

interface CountryCardProps {
  id: string;
  name: string;
  imageId: string;
  universities: number;
  courses: number;
  flagCode?: string;
}

export const CountryCard: React.FC<CountryCardProps> = ({
  id,
  name,
  imageId,
  universities,
  courses,
}) => {
  return (
    <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.3 }}>
      <Card
        isPressable
        as={Link}
        to={`/study-abroad/${name.toLowerCase()}`}
        className="overflow-hidden border border-default-200"
      >
        <CardBody className="p-0">
          <div className="relative h-48 overflow-hidden">
            <img
              src={`${imageId}`}
              alt={name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
              <div className="flex items-center gap-3 w-full">
                <img
                  src={`https://flagcdn.com/w80/${id.toLowerCase()}.png`}
                  alt={`${name} flag`}
                  className="w-8 h-8 rounded-full border-2 border-white shadow-lg"
                />
                <h3 className="text-white text-xl font-semibold">{name}</h3>
              </div>
            </div>
          </div>
          <div className="p-4">
            <div className="flex justify-between mb-4">
              <div className="flex items-center gap-2">
                <Icon icon="lucide:building" className="text-primary" />
                <span className="text-sm">{universities} Universities</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon icon="lucide:book-open" className="text-primary" />
                <span className="text-sm">{courses} Courses</span>
              </div>
            </div>
            <Button
              color="primary"
              variant="flat"
              fullWidth
              endContent={<Icon icon="lucide:arrow-right" />}
            >
              Explore Options
            </Button>
          </div>
        </CardBody>
      </Card>
    </motion.div>
  );
};
