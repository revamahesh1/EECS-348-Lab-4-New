CC=gcc
CFLAGS= -Wall
TARGET= main
OBJECTS = main.o isOdd.o


all: $(TARGET)

$(TARGET): $(OBJECTS)
	$(CC) $(CFLAGS) $(OBJECTS) -o $(TARGET)

main.o: main.c 
	$(CC) $(CFLAGS) -c main.c 

isOdd.o: isOdd.c 
	$(CC) $(CFLAGS) -c isOdd.c

clean:
	rm -f $(OBJECTS) $(TARGET) 
