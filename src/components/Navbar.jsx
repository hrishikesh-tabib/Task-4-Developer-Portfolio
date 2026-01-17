import { Box, Flex, Button, useColorMode, Text, Stack } from '@chakra-ui/react';
import { MoonIcon, SunIcon } from '@chakra-ui/icons';

// Note: If @chakra-ui/icons is not installed, we can use text or other icons.
// Since we didn't check for icons package, I'll use simple text for toggle for safety, 
// or assume standard icons if available. 
// Safest is to use emoji or text if unsure about icons package.
// Let's use text/emoji for the toggle to be safe: 🌙 / ☀️

export default function Navbar() {
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Box px={4} borderBottom="1px" borderColor={colorMode === 'light' ? 'gray.200' : 'gray.700'}>
      <Flex h={16} alignItems={'center'} justifyContent={'space-between'}>
        <Text fontSize="xl" fontWeight="bold">
          My Portfolio
        </Text>

        <Flex alignItems={'center'}>
          <Stack direction={'row'} spacing={7}>
            {/* Navigation Links - could be Scroll Link or Router Link. 
                For single page, we can use standard anchors with ID. */}
            <Button variant="ghost" as="a" href="#about">About</Button>
            <Button variant="ghost" as="a" href="#skills">Skills</Button>
            <Button variant="ghost" as="a" href="#projects">Projects</Button>

            <Button onClick={toggleColorMode}>
              {colorMode === 'light' ? '🌙' : '☀️'}
            </Button>
          </Stack>
        </Flex>
      </Flex>
    </Box>
  );
}
