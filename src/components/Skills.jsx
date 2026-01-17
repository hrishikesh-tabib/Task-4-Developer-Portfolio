import { Box, Container, Heading, VStack, Text, Progress, SimpleGrid } from '@chakra-ui/react';

const skills = [
    { name: "HTML/CSS", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "Node.js & Express", level: 80 },
    { name: "React", level: 70 },
    { name: "MongoDB", level: 75 },
];

export default function Skills() {
    return (
        <Box id="skills" py={10} bg="blackAlpha.50">
            <Container maxW="container.md">
                <Heading as="h2" size="xl" mb={8} textAlign="center">Skills</Heading>
                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10}>
                    {skills.map((skill) => (
                        <Box key={skill.name}>
                            <Text mb={2} fontWeight="bold">{skill.name}</Text>
                            <Progress value={skill.level} colorScheme="teal" borderRadius="md" hasStripe isAnimated />
                        </Box>
                    ))}
                </SimpleGrid>
            </Container>
        </Box>
    );
}
