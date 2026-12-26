
import random

secret_number = random.randint(1, 100)
attempts = 0
guess_list = []

while attempts < 5:

    guess = int(input("Enter a number between 1-100: "))

    guess_list.append(guess)
    attempts += 1

    if guess == secret_number:
        print("Woohoo! Way to go!")
        break

    elif guess < secret_number:
        print("Let me hold your hand while I tell you this... you need to go higher!")
        
    elif abs(guess - secret_number) <= 5:
        print("You're so, so, so, so, SO close! I'm not kidding!")

    else:
        print("So close... I'm kidding, go lower!")

else:
    print("Five attempts? The number has officially defeated you.")
    print(f"The secret number was {secret_number}")

print("Your guesses:", guess_list)
print("Attempts used:", attempts)

