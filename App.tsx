import { Audio } from 'expo-av';
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  StyleSheet,
  Dimensions,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const GROUND_HEIGHT = 50;
const OBSTACLE_WIDTH = 40;
const OBSTACLE_HEIGHT = 40;

export default function App() {
  const [screen, setScreen] = useState("start");

  const [dinoBottom, setDinoBottom] = useState(GROUND_HEIGHT);
  const [obstacleLeft, setObstacleLeft] = useState(width / 1.2);
  const [isJumping, setIsJumping] = useState(false);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  //saltos
  const jump = () => {
    if (!isJumping && !isGameOver && screen === "game") {
      setIsJumping(true);
      let heightJump = 0;

      const up = setInterval(() => {
        if (heightJump < 110) {
          heightJump += 4;
          setDinoBottom(GROUND_HEIGHT + heightJump);
        } else {
          clearInterval(up);

          const down = setInterval(() => {
            if (heightJump > 0) {
              heightJump -= 7;
              setDinoBottom(GROUND_HEIGHT + heightJump);
            } else {
              clearInterval(down);
              setIsJumping(false);
            }
          }, 15);
        }
      }, 15);
    }
  };
  //  Movimiento del obstaculo
  useEffect(() => {
    if (screen !== "game" || isGameOver) return;

    const interval = setInterval(() => {
      setObstacleLeft(prev => {
        if (prev <= -OBSTACLE_WIDTH) {
          setScore(s => s + 1);
          return width;
        }
        return prev - 7;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [screen, isGameOver]);
 
  useEffect(() => {
    if (screen !== "game") return;

    if (
      obstacleLeft < 90 &&
      obstacleLeft > 20 &&
      dinoBottom < GROUND_HEIGHT + 20
    ) {
      setIsGameOver(true);
    }
  }, [obstacleLeft, dinoBottom, screen]);

  const resetGame = () => {
    setIsGameOver(false);
    setObstacleLeft(width / 1.2);
    setScore(0);
    setDinoBottom(GROUND_HEIGHT);
    setIsJumping(false);
  };
 
  if (screen === "start") {
    return (
      <View style={styles.fullScreen}>
        <Text style={styles.bigTitle}>DINO JUMP </Text>
        <Text style={{ fontSize: 190, marginBottom: 230}}>🦖</Text>

        <TouchableOpacity
          style={styles.mainButton}
          onPress={() => setScreen("pregame")}
        >
          <Text style={styles.mainButtonText}>ABRIR JUEGO</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (screen === "pregame") {
    return (
      <View style={styles.fullScreen}>
        <Text style={styles.subtitle}>¿List@ para jugar?</Text>

        <TouchableOpacity
          style={styles.mainButton}
          onPress={() => setScreen("game")}
        >
          <Text style={styles.mainButtonText}>COMENZAR</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <TouchableWithoutFeedback onPress={isGameOver ? resetGame : jump}>
      <View style={styles.container}>

        <View style={styles.gameArea}>

          <View style={styles.ground} />

          <Text style={[styles.dino, { bottom: dinoBottom }]}>🦖</Text>

          <Text style={[styles.cactus, { left: obstacleLeft }]}>🌵</Text>

          <Text style={styles.score}>Puntos: {score}</Text>

          {isGameOver && <Text style={styles.gameOver}>GAME OVER 😭</Text>}

        </View>

        <TouchableOpacity
          style={styles.exitOutside}
          onPress={() => setScreen("start")}
        >
          <Text style={styles.exitText}>SALIR</Text>
        </TouchableOpacity>

      </View>
    </TouchableWithoutFeedback>
  );
}


// Estilos
const styles = StyleSheet.create({
  fullScreen: {
    flex: 1,
    backgroundColor: '#bd9c6bf3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bigTitle: {
    fontSize: 52,
    fontFamily: '',
    color: 'white',
    
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 24,
    color: 'white',
    marginBottom: 30,
  },
  mainButton: {
    backgroundColor: '#002403ff',
    paddingVertical: 15,
    paddingHorizontal: 35,
    borderRadius: 15,
  },
  mainButtonText: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
  },

  container: {
    flex: 1,
    backgroundColor: '#e0f7fa',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gameArea: {
    width: width * 0.8,
    height: height * 0.4,
    backgroundColor: '#c8e6c9',
    alignItems: 'center',
    justifyContent: 'flex-end',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#4caf50',
    overflow: 'hidden',
  },
  ground: {
    position: 'absolute',
    bottom: 0,
    height: GROUND_HEIGHT,
    width: '100%',
    backgroundColor: '#8d6e63',
  },
  dino: {
  position: 'absolute',
  left: 50,
  fontSize: 50,
  transform: [{ scaleX: -1 }],
},
  cactus: {
    position: 'absolute',
    bottom: GROUND_HEIGHT,
    fontSize: 40,
  },
  score: {
    position: 'absolute',
    top: 20,
    fontSize: 18,
    fontWeight: 'bold',
  },
  gameOver: {
    position: 'absolute',
    top: '40%',
    fontSize: 28,
    color: 'red',
    fontWeight: 'bold',
  },
  exitOutside: {
    marginTop: 20,
    backgroundColor: '#d32f2f',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 15,
    alignSelf: 'center',
  },
  exitText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
