import { Box, Container, Heading, SimpleGrid, Text, Card, CardHeader, CardBody, CardFooter, Button, Image, Stack } from '@chakra-ui/react';

const projects = [
    {
        title: "Project One",
        description: "A cool project using Node.js and Express.",
        imageUrl: "/project-node.png",
        link: "#"
    },
    {
        title: "Project Two",
        description: "A React app with dynamic features.",
        imageUrl: "/project-react.png",
        link: "#"
    },
    {
        title: "Project Three",
        description: "Full stack application with MongoDB.",
        imageUrl: "/project-fullstack.png",
        link: "#"
    }
];

export default function Projects() {
    return (
        <Box id="projects" py={10}>
            <Container maxW="container.xl">
                <Heading as="h2" size="xl" mb={8} textAlign="center">Projects</Heading>
                <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={10}>
                    {projects.map((project, index) => (
                        <Card key={index} overflow="hidden" variant="outline">
                            <Image
                                objectFit="cover"
                                src={project.imageUrl}
                                alt={project.title}
                            />
                            <CardBody>
                                <Stack spacing="3">
                                    <Heading size="md">{project.title}</Heading>
                                    <Text>
                                        {project.description}
                                    </Text>
                                </Stack>
                            </CardBody>
                            <CardFooter>
                                <Button variant="solid" colorScheme="blue" as="a" href={project.link}>
                                    View Project
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </SimpleGrid>
            </Container>
        </Box>
    );
}
