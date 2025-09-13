import React from "react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import {
  Navbar as HeroNavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Link,
  Button,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Study Abroad", path: "/study-abroad", hasDropdown: true },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  const countries = [
    { name: "United States", id: "usa" },
    { name: "United Kingdom", id: "uk" },
    { name: "Canada", id: "canada" },
    { name: "Australia", id: "australia" },
    { name: "Germany", id: "germany" },
    { name: "Ireland", id: "ireland" },
    { name: "France", id: "france" },
  ];

  return (
    <HeroNavbar
      isBordered
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen}
      maxWidth="xl"
      className="bg-white/80 backdrop-blur-md"
    >
      <NavbarContent>
        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="sm:hidden"
        />
        <NavbarBrand>
          <RouterLink to="/" className="flex items-center gap-2">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-primary"
            >
              <span className="text-white font-bold text-lg">CH</span>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="font-bold text-inherit text-lg"
            >
              Career<span className="text-primary">HQ</span>
            </motion.p>
          </RouterLink>
        </NavbarBrand>
      </NavbarContent>

      <NavbarContent className="hidden sm:flex gap-4" justify="center">
        {navItems.map((item) =>
          item.hasDropdown ? (
            <NavbarItem key={item.name}>
              <Dropdown>
                <DropdownTrigger>
                  <Button
                    variant="light"
                    className={`${
                      isActive(item.path) ? "text-primary" : "text-foreground"
                    }`}
                    endContent={<Icon icon="lucide:chevron-down" width={16} />}
                  >
                    {item.name}
                  </Button>
                </DropdownTrigger>
                <DropdownMenu aria-label="Study Abroad Countries">
                  <DropdownItem key="all" as={RouterLink} to={item.path}>
                    All Countries
                  </DropdownItem>
                  {countries.map((country) => (
                    <DropdownItem
                      key={country.id}
                      as={RouterLink}
                      to={`${item.path}/${country.id}`}
                    >
                      {country.name}
                    </DropdownItem>
                  ))}
                </DropdownMenu>
              </Dropdown>
            </NavbarItem>
          ) : (
            <NavbarItem key={item.name} isActive={isActive(item.path)}>
              <Link
                as={RouterLink}
                to={item.path}
                color={isActive(item.path) ? "primary" : "foreground"}
                className="font-medium"
              >
                {item.name}
              </Link>
            </NavbarItem>
          )
        )}
      </NavbarContent>

      <NavbarContent justify="end">
        <NavbarItem className="hidden sm:flex">
          <Button
            as={RouterLink}
            to="/contact"
            color="primary"
            variant="shadow"
            startContent={<Icon icon="lucide:calendar" />}
            className="font-medium"
          >
            Free Consultation
          </Button>
        </NavbarItem>
      </NavbarContent>

      <NavbarMenu className="pt-6">
        {navItems.map((item) =>
          item.hasDropdown ? (
            <div key={item.name} className="mb-4">
              <p className="font-medium text-primary mb-2">{item.name}</p>
              <NavbarMenuItem key="all">
                <Link
                  as={RouterLink}
                  to={item.path}
                  className="w-full py-2 px-3 rounded-md hover:bg-default-100"
                  size="lg"
                >
                  All Countries
                </Link>
              </NavbarMenuItem>
              {countries.map((country) => (
                <NavbarMenuItem key={country.id}>
                  <Link
                    as={RouterLink}
                    to={`${item.path}/${country.id}`}
                    className="w-full py-2 px-3 rounded-md hover:bg-default-100"
                    size="lg"
                  >
                    {country.name}
                  </Link>
                </NavbarMenuItem>
              ))}
            </div>
          ) : (
            <NavbarMenuItem key={item.name}>
              <Link
                as={RouterLink}
                to={item.path}
                color={isActive(item.path) ? "primary" : "foreground"}
                size="lg"
                className="w-full"
              >
                {item.name}
              </Link>
            </NavbarMenuItem>
          )
        )}
        <NavbarMenuItem className="mt-6">
          <Button
            as={RouterLink}
            to="/contact"
            color="primary"
            variant="shadow"
            startContent={<Icon icon="lucide:calendar" />}
            className="font-medium w-full"
            size="lg"
          >
            Free Consultation
          </Button>
        </NavbarMenuItem>
      </NavbarMenu>
    </HeroNavbar>
  );
};
