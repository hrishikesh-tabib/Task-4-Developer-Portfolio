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
                                Hey, I'm Hrishikesh-student, developer and builder! I'm currently a First Year student at IIT Madras and a core member of the tech team at E-Cell WMO.
                                My coding journey started in the "engine room"—building robust backends with Node.js, Express, and MongoDB.
                                I loved the logic, but I realized I wanted to build things people can actually see and interact with.
                                Right now, I'm bridging that gap by mastering React and Chakra UI.
                                The goal? To become a complete Full-Stack developer who can handle everything from the database architecture to the pixel-perfect design.
                            </Text>
                        </Box>
                    </Flex>
                </VStack>
            </Container>
        </Box>
    );
}
