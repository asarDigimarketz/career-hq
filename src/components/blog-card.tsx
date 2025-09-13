import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardBody, Chip } from '@heroui/react';
import { Icon } from '@iconify/react';
import { motion } from 'framer-motion';

interface BlogCardProps {
  id: string;
  title: string;
  excerpt: string;
  imageId: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
}

export const BlogCard: React.FC<BlogCardProps> = ({
  id,
  title,
  excerpt,
  imageId,
  date,
  author,
  category,
  readTime
}) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Card 
        isPressable 
        as={Link} 
        to={`/blog/${id}`}
        className="overflow-hidden border border-default-200"
      >
        <CardBody className="p-0">
          <div className="relative h-48 overflow-hidden">
            <img 
              src={`https://img.heroui.chat/image/places?w=600&h=400&u=${imageId}`}
              alt={title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3">
              <Chip color="primary" size="sm">{category}</Chip>
            </div>
          </div>
          <div className="p-4">
            <div className="flex items-center gap-3 text-foreground-500 text-xs mb-2">
              <div className="flex items-center gap-1">
                <Icon icon="lucide:calendar" size={14} />
                <span>{date}</span>
              </div>
              <div className="flex items-center gap-1">
                <Icon icon="lucide:clock" size={14} />
                <span>{readTime}</span>
              </div>
            </div>
            
            <h3 className="text-lg font-semibold mb-2 line-clamp-2">{title}</h3>
            <p className="text-foreground-500 text-sm mb-3 line-clamp-2">{excerpt}</p>
            
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                <Icon icon="lucide:user" className="text-primary" size={14} />
              </div>
              <span className="text-sm">{author}</span>
            </div>
          </div>
        </CardBody>
      </Card>
    </motion.div>
  );
};