.PHONY: all install install-backend install-frontend start start-backend start-frontend stop logs reset-db install-deps

PIDS_DIR := .run
LOGS_DIR := $(PIDS_DIR)/logs

all: install

install: install-backend install-frontend

install-backend:
	@echo "Installing backend dependencies..."
	cd backend && npm install

install-frontend:
	@echo "Installing frontend dependencies..."
	cd frontend && npm install

start: start-backend start-frontend

start-backend:
	@echo "Starting backend in background (logs -> $(LOGS_DIR)/backend.log)..."
	@echo "Creating run and log directories..."
	@mkdir -p $(PIDS_DIR) $(LOGS_DIR)
	@cd backend && nohup npm run dev > $(CURDIR)/$(LOGS_DIR)/backend.log 2>&1 & echo $$! > $(CURDIR)/$(PIDS_DIR)/backend.pid
	@echo "Backend PID: `cat $(CURDIR)/$(PIDS_DIR)/backend.pid`"
	@echo "Backend running at: http://localhost:4000"

start-frontend:
	@echo "Starting frontend in background (logs -> $(LOGS_DIR)/frontend.log)..."
	@echo "Creating run and log directories..."
	@mkdir -p $(PIDS_DIR) $(LOGS_DIR)
	@cd frontend && nohup npm run dev > $(CURDIR)/$(LOGS_DIR)/frontend.log 2>&1 & echo $$! > $(CURDIR)/$(PIDS_DIR)/frontend.pid
	@echo "Frontend PID: `cat $(CURDIR)/$(PIDS_DIR)/frontend.pid`"
	@echo "Frontend running at: http://localhost:5173"

stop:
	@echo "Stopping backend/frontend..."
	@mkdir -p $(CURDIR)/$(PIDS_DIR)
	@for svc in backend frontend; do \
		pidfile="$(CURDIR)/$(PIDS_DIR)/$$svc.pid"; \
		if [ -f "$$pidfile" ]; then \
			pid=`cat "$$pidfile"`; \
			if [ -n "$$pid" ] && kill -0 "$$pid" 2>/dev/null; then \
				kill "$$pid" 2>/dev/null && echo "Stopped $$svc (pid $$pid)"; \
			else \
				echo "$$svc pid $$pid not running"; \
			fi; \
			rm -f "$$pidfile"; \
		else \
			echo "No pidfile for $$svc at $$pidfile"; \
		fi; \
	done

logs:
	@mkdir -p $(CURDIR)/$(LOGS_DIR)
	@echo "Tailing logs (backend then frontend). Use Ctrl-C to exit."
	@tail -f $(CURDIR)/$(LOGS_DIR)/backend.log $(CURDIR)/$(LOGS_DIR)/frontend.log

reset-db:
	@echo "Removing backend SQLite file (backend/data.sqlite)"
	@rm -f backend/data.sqlite

run-backend-foreground:
	@cd backend && npm run dev

run-frontend-foreground:
	@cd frontend && npm run dev
