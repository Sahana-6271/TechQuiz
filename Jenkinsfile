
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Getting source code from GitHub'
                checkout scm
            }
        }

        stage('Build') {
            steps {
                echo 'Building TechQuiz Docker Image'
                bat 'docker build -t techquiz .'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying TechQuiz Container'

                bat 'docker rm -f techquiz-container || exit /b 0'

                bat 'docker run -d --name techquiz-container -p 8081:80 techquiz'
            }
        }
    }

    post {
        success {
            echo 'TechQuiz deployed successfully!'
        }

        failure {
            echo 'TechQuiz deployment failed!'
        }
    }
}
