import { Box, Container, Heading, Text, VStack, Image, Flex } from '@chakra-ui/react';

export default function About() {
    return (
        <Box id="about" py={10}>
            <Container maxW="container.md">
                <VStack spacing={8}>
                    <Heading as="h1" size="2xl">About Me</Heading>
                    <Flex direction={{ base: 'column', md: 'row' }} align="center" gap={8}>
                        <Image
                            borderRadius="full"
                            boxSize="150px"
                            src="/profile.png"
                            alt="Profile Picture"
                            fallbackSrc="https://via.placeholder.com/150"
                        />
                        <Box>
                            <Text fontSize="lg">
                                Hello! I'm a passionate developer with a strong interest in building modern web applications.
                                With a background in Node.js and Express, I'm now diving deep into the React ecosystem with Chakra UI.
                                I love learning new technologies and solving real-world problems.
                            </Text>
                        </Box>
                    </Flex>
                </VStack>
            </Container>
        </Box>
    );
}
