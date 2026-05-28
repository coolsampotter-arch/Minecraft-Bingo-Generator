(() => {
      "use strict";

      const AppConfig = Object.freeze({
        itemTextureBasePath: "assets/textures/items/",
        blockTextureBasePath: "assets/textures/block/",
        boardSizes: [3, 6, 9, 12],
        defaultBoardSize: 3
      });

      const Categories = Object.freeze({
        armor: "Armor",
        building: "Building Blocks",
        colored: "Colored Blocks",
        combat: "Combat",
        farming: "Farming",
        food: "Food",
        minerals: "Minerals and Ores",
        nature: "Nature",
        nether: "Nether",
        redstone: "Redstone",
        tools: "Tools",
        transport: "Transportation",
        utility: "Utility",
        wood: "Wood"
      });

      const DOM = {
        board: document.getElementById("board"),
        boardSize: document.getElementById("boardSize"),
        generateButton: document.getElementById("generateButton"),
        shuffleButton: document.getElementById("shuffleButton"),
        toggleNamesButton: document.getElementById("toggleNamesButton"),
        blacklistForm: document.getElementById("blacklistForm"),
        blacklistInput: document.getElementById("blacklistInput"),
        categoryForm: document.getElementById("categoryForm"),
        categorySelect: document.getElementById("categorySelect"),
        blacklistList: document.getElementById("blacklistList"),
        message: document.getElementById("message"),
        statusText: document.getElementById("statusText")
      };

      function slug(value) {
        return value.toLowerCase().replace(/'/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
      }

      const ITEMS = Object.freeze([
        { name: "Stone", file: "stone", category: "building" },
        { name: "Granite", file: "granite", category: "building" },
        { name: "Polished Granite", file: "polished_granite", category: "building" },
        { name: "Diorite", file: "diorite", category: "building" },
        { name: "Polished Diorite", file: "polished_diorite", category: "building" },
        { name: "Andesite", file: "andesite", category: "building" },
        { name: "Polished Andesite", file: "polished_andesite", category: "building" },
        { name: "Deepslate", file: "deepslate", category: "building" },
        { name: "Cobbled Deepslate", file: "cobbled_deepslate", category: "building" },
        { name: "Tuff", file: "tuff", category: "building" },
        { name: "Calcite", file: "calcite", category: "building" },
        { name: "Dripstone Block", file: "dripstone_block", category: "building" },
        { name: "Cobblestone", file: "cobblestone", category: "building" },
        { name: "Mossy Cobblestone", file: "mossy_cobblestone", category: "building" },
        { name: "Bricks", file: "bricks", category: "building" },
        { name: "Sandstone", file: "sandstone", category: "building" },
        { name: "Red Sandstone", file: "red_sandstone", category: "building" },
        { name: "Blackstone", file: "blackstone", category: "building" },
        { name: "Dirt", file: "dirt", category: "building" },
        { name: "Coarse Dirt", file: "coarse_dirt", category: "building" },
        { name: "Grass Block", file: "grass_block", category: "building" },
        { name: "Sand", file: "sand", category: "building" },
        { name: "Red Sand", file: "red_sand", category: "building" },
        { name: "Gravel", file: "gravel", category: "building" },
        { name: "Clay", file: "clay", category: "building" },
        { name: "Obsidian", file: "obsidian", category: "building" },
        { name: "Crying Obsidian", file: "crying_obsidian", category: "building" },
        { name: "Oak Log", file: "oak_log", category: "wood" },
        { name: "Oak Planks", file: "oak_planks", category: "wood" },
        { name: "Spruce Log", file: "spruce_log", category: "wood" },
        { name: "Spruce Planks", file: "spruce_planks", category: "wood" },
        { name: "Birch Log", file: "birch_log", category: "wood" },
        { name: "Birch Planks", file: "birch_planks", category: "wood" },
        { name: "Jungle Log", file: "jungle_log", category: "wood" },
        { name: "Jungle Planks", file: "jungle_planks", category: "wood" },
        { name: "Acacia Log", file: "acacia_log", category: "wood" },
        { name: "Acacia Planks", file: "acacia_planks", category: "wood" },
        { name: "Dark Oak Log", file: "dark_oak_log", category: "wood" },
        { name: "Dark Oak Planks", file: "dark_oak_planks", category: "wood" },
        { name: "Mangrove Log", file: "mangrove_log", category: "wood" },
        { name: "Mangrove Planks", file: "mangrove_planks", category: "wood" },
        { name: "Cherry Log", file: "cherry_log", category: "wood" },
        { name: "Cherry Planks", file: "cherry_planks", category: "wood" },
        { name: "Coal Ore", file: "coal_ore", category: "minerals" },
        { name: "Iron Ore", file: "iron_ore", category: "minerals" },
        { name: "Copper Ore", file: "copper_ore", category: "minerals" },
        { name: "Gold Ore", file: "gold_ore", category: "minerals" },
        { name: "Redstone Ore", file: "redstone_ore", category: "minerals" },
        { name: "Emerald Ore", file: "emerald_ore", category: "minerals" },
        { name: "Lapis Ore", file: "lapis_ore", category: "minerals" },
        { name: "Diamond Ore", file: "diamond_ore", category: "minerals" },
        { name: "Coal", file: "coal", category: "minerals" },
        { name: "Charcoal", file: "charcoal", category: "minerals" },
        { name: "Iron Ingot", file: "iron_ingot", category: "minerals" },
        { name: "Copper Ingot", file: "copper_ingot", category: "minerals" },
        { name: "Gold Ingot", file: "gold_ingot", category: "minerals" },
        { name: "Diamond", file: "diamond", category: "minerals" },
        { name: "Emerald", file: "emerald", category: "minerals" },
        { name: "Lapis Lazuli", file: "lapis_lazuli", category: "minerals" },
        { name: "Redstone Dust", file: "redstone", category: "minerals" },
        { name: "Netherite Ingot", file: "netherite_ingot", category: "minerals" },
        { name: "Iron Block", file: "iron_block", category: "minerals" },
        { name: "Gold Block", file: "gold_block", category: "minerals" },
        { name: "Diamond Block", file: "diamond_block", category: "minerals" },
        { name: "Emerald Block", file: "emerald_block", category: "minerals" },
        { name: "Apple", file: "apple", category: "food" },
        { name: "Bread", file: "bread", category: "food" },
        { name: "Carrot", file: "carrot", category: "food" },
        { name: "Potato", file: "potato", category: "food" },
        { name: "Baked Potato", file: "baked_potato", category: "food" },
        { name: "Beetroot", file: "beetroot", category: "food" },
        { name: "Cooked Beef", file: "cooked_beef", category: "food" },
        { name: "Cooked Chicken", file: "cooked_chicken", category: "food" },
        { name: "Cooked Porkchop", file: "cooked_porkchop", category: "food" },
        { name: "Cooked Cod", file: "cooked_cod", category: "food" },
        { name: "Cooked Salmon", file: "cooked_salmon", category: "food" },
        { name: "Golden Apple", file: "golden_apple", category: "food" },
        { name: "Golden Carrot", file: "golden_carrot", category: "food" },
        { name: "Wheat", file: "wheat", category: "farming" },
        { name: "Wheat Seeds", file: "wheat_seeds", category: "farming" },
        { name: "Pumpkin Seeds", file: "pumpkin_seeds", category: "farming" },
        { name: "Beetroot Seeds", file: "beetroot_seeds", category: "farming" },
        { name: "Sugar Cane", file: "sugar_cane", category: "farming" },
        { name: "Cactus", file: "cactus", category: "farming" },
        { name: "Pumpkin", file: "pumpkin", category: "farming" },
        { name: "Melon", file: "melon", category: "farming" },
        { name: "Hay Bale", file: "hay_block", category: "farming" },
        { name: "Wooden Sword", file: "wooden_sword", category: "combat" },
        { name: "Stone Sword", file: "stone_sword", category: "combat" },
        { name: "Iron Sword", file: "iron_sword", category: "combat" },
        { name: "Diamond Sword", file: "diamond_sword", category: "combat" },
        { name: "Netherite Sword", file: "netherite_sword", category: "combat" },
        { name: "Bow", file: "bow", category: "combat" },
        { name: "Crossbow", file: "crossbow_standby", category: "combat" },
        { name: "Arrow", file: "arrow", category: "combat" },
        { name: "Shield", file: "shield", category: "combat" },
        { name: "Leather Helmet", file: "leather_helmet", category: "armor" },
        { name: "Leather Chestplate", file: "leather_chestplate", category: "armor" },
        { name: "Iron Helmet", file: "iron_helmet", category: "armor" },
        { name: "Iron Chestplate", file: "iron_chestplate", category: "armor" },
        { name: "Diamond Helmet", file: "diamond_helmet", category: "armor" },
        { name: "Diamond Chestplate", file: "diamond_chestplate", category: "armor" },
        { name: "Wooden Pickaxe", file: "wooden_pickaxe", category: "tools" },
        { name: "Stone Pickaxe", file: "stone_pickaxe", category: "tools" },
        { name: "Iron Pickaxe", file: "iron_pickaxe", category: "tools" },
        { name: "Diamond Pickaxe", file: "diamond_pickaxe", category: "tools" },
        { name: "Iron Axe", file: "iron_axe", category: "tools" },
        { name: "Diamond Axe", file: "diamond_axe", category: "tools" },
        { name: "Shears", file: "shears", category: "tools" },
        { name: "Flint and Steel", file: "flint_and_steel", category: "tools" },
        { name: "Bucket", file: "bucket", category: "tools" },
        { name: "Water Bucket", file: "water_bucket", category: "tools" },
        { name: "Lava Bucket", file: "lava_bucket", category: "tools" },
        { name: "Fishing Rod", file: "fishing_rod", category: "tools" },
        { name: "Crafting Table", file: "crafting_table", category: "utility" },
        { name: "Furnace", file: "furnace", category: "utility" },
        { name: "Chest", file: "chest", category: "utility" },
        { name: "Barrel", file: "barrel", category: "utility" },
        { name: "Anvil", file: "anvil", category: "utility" },
        { name: "Enchanting Table", file: "enchanting_table", category: "utility" },
        { name: "Brewing Stand", file: "brewing_stand", category: "utility" },
        { name: "Cauldron", file: "cauldron", category: "utility" },
        { name: "Torch", file: "torch", category: "utility" },
        { name: "Ladder", file: "ladder", category: "utility" },
        { name: "Book", file: "book", category: "utility" },
        { name: "Paper", file: "paper", category: "utility" },
        { name: "Map", file: "map", category: "utility" },
        { name: "Compass", file: "compass_00", category: "utility" },
        { name: "Clock", file: "clock_00", category: "utility" },
        { name: "Name Tag", file: "name_tag", category: "utility" },
        { name: "Saddle", file: "saddle", category: "utility" },
        { name: "Item Frame", file: "item_frame", category: "utility" },
        { name: "Daylight Sensor", file: "daylight_sensor", category: "redstone" },
        { name: "Redstone Torch", file: "redstone_torch", category: "redstone" },
        { name: "Repeater", file: "repeater", category: "redstone" },
        { name: "Comparator", file: "comparator", category: "redstone" },
        { name: "Lever", file: "lever", category: "redstone" },
        { name: "Piston", file: "piston", category: "redstone" },
        { name: "Sticky Piston", file: "sticky_piston", category: "redstone" },
        { name: "Observer", file: "observer", category: "redstone" },
        { name: "Dispenser", file: "dispenser", category: "redstone" },
        { name: "Dropper", file: "dropper", category: "redstone" },
        { name: "Rail", file: "rail", category: "transport" },
        { name: "Powered Rail", file: "powered_rail", category: "transport" },
        { name: "Minecart", file: "minecart", category: "transport" },
        { name: "Oak Boat", file: "oak_boat", category: "transport" },
        { name: "Spruce Boat", file: "spruce_boat", category: "transport" },
        { name: "Blaze Rod", file: "blaze_rod", category: "nether" },
        { name: "Blaze Powder", file: "blaze_powder", category: "nether" },
        { name: "Ghast Tear", file: "ghast_tear", category: "nether" },
        { name: "Magma Cream", file: "magma_cream", category: "nether" },
        { name: "Nether Wart", file: "nether_wart", category: "nether" },
        { name: "Netherrack", file: "netherrack", category: "nether" },
        { name: "Soul Sand", file: "soul_sand", category: "nether" },
        { name: "Glowstone", file: "glowstone", category: "nether" },
        { name: "Quartz Block", file: "quartz_block", category: "nether" },
        { name: "Dandelion", file: "dandelion", category: "nature" },
        { name: "Poppy", file: "poppy", category: "nature" },
        { name: "Blue Orchid", file: "blue_orchid", category: "nature" },
        { name: "Allium", file: "allium", category: "nature" },
        { name: "Oak Sapling", file: "oak_sapling", category: "nature" },
        { name: "Spruce Sapling", file: "spruce_sapling", category: "nature" },
        { name: "Oak Leaves", file: "oak_leaves", category: "nature" },
        { name: "Spruce Leaves", file: "spruce_leaves", category: "nature" }
      ]);

      const Assets = (() => {
        const itemDatabase = ITEMS.slice();
        const itemByName = new Map(itemDatabase.map((entry) => [entry.name, entry]));
        const failedTextures = new Set();

        function normaliseTextureName(file) {
          if (file === "daylight_sensor") return "daylight_detector";
          return file;
        }

        function getBaseTextureName(file) {
          const woodBases = ["oak", "spruce", "birch", "jungle", "acacia", "dark_oak", "mangrove", "cherry", "bamboo", "crimson", "warped"];
          const woodBase = woodBases.find((base) => file.startsWith(`${base}_`));
          if (woodBase && (file.includes("_stairs") || file.includes("_slab"))) return `${woodBase}_planks`;
          if (file.includes("_stairs")) return file.replace("_stairs", "");
          if (file.includes("_slab")) return file.replace("_slab", "");
          if (file.includes("_wall")) return file.replace("_wall", "");
          if (file.includes("_fence_gate")) return file.replace("_fence_gate", "_planks");
          if (file.includes("_fence")) return file.replace("_fence", "_planks");
          return file;
        }

        function getTexturePaths(item) {
          let file = item.file;
          file = normaliseTextureName(file);
          file = getBaseTextureName(file);

          return {
            item: `${AppConfig.itemTextureBasePath}${file}.png`,
            block: `${AppConfig.blockTextureBasePath}${file}.png`
          };
        }

        function markFailed(itemName) {
          failedTextures.add(itemName);
        }

        function hasFailed(itemName) {
          return failedTextures.has(itemName);
        }

        return {
          itemDatabase,
          itemByName,
          getTexturePaths,
          normaliseTextureName,
          getBaseTextureName,
          markFailed,
          hasFailed
        };
      })();

      const State = {
        boardSize: AppConfig.defaultBoardSize,
        showNames: true,
        boardData: [],
        itemBlacklist: new Set(),
        categoryBlacklist: new Set()
      };

      const MultiplayerModel = {
        roomId: "",
        teams: [],
        players: [],
        scoreboard: [],
        serialize() {
          return {
            roomId: this.roomId,
            teams: this.teams.map((team) => ({ ...team })),
            players: this.players.map((player) => ({ ...player })),
            scoreboard: this.scoreboard.map((score) => ({ ...score })),
            game: Rules.serialize()
          };
        },
        apply(snapshot) {
          if (!snapshot) return;
          this.roomId = snapshot.roomId || "";
          this.teams = Array.isArray(snapshot.teams) ? snapshot.teams.map((team) => ({ ...team })) : [];
          this.players = Array.isArray(snapshot.players) ? snapshot.players.map((player) => ({ ...player })) : [];
          this.scoreboard = Array.isArray(snapshot.scoreboard) ? snapshot.scoreboard.map((score) => ({ ...score })) : [];
          if (snapshot.game) {
            Rules.applySerialized(snapshot.game);
            Renderer.renderAll();
          }
        }
      };

      const Rules = {
        normalize(value) {
          return value.trim().replace(/\s+/g, " ").toLowerCase();
        },
        availableItems() {
          return Assets.itemDatabase.filter((entry) => {
            return !State.itemBlacklist.has(this.normalize(entry.name)) && !State.categoryBlacklist.has(entry.category);
          });
        },
        shuffle(items) {
          const result = items.slice();
          for (let index = result.length - 1; index > 0; index -= 1) {
            const swapIndex = Math.floor(Math.random() * (index + 1));
            [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
          }
          return result;
        },
        createBoard() {
          const needed = State.boardSize * State.boardSize;
          const available = this.availableItems();

          if (available.length < needed) {
            State.boardData = [];
            return {
              ok: false,
              message: available.length === 0
                ? "Every item is blacklisted. Remove at least one item."
                : `Need ${needed} unique items, but only ${available.length} are available.`
            };
          }

          State.boardData = this.shuffle(available).slice(0, needed).map((entry, index) => ({
            item: entry.name,
            marked: false,
            id: `tile-${index}-${slug(entry.name)}`
          }));

          return { ok: true, message: "" };
        },
        toggleMark(index) {
          const cell = State.boardData[index];
          if (!cell) return null;
          cell.marked = !cell.marked;
          return { index, cell };
        },
        addItemBlacklist(value) {
          const normalized = this.normalize(value);
          if (!normalized) return "Type an item name first.";
          const match = Assets.itemDatabase.find((entry) => this.normalize(entry.name) === normalized);
          if (!match) return "That item is not in the item database.";
          State.itemBlacklist.add(normalized);
          return "";
        },
        addCategoryBlacklist(category) {
          if (!Categories[category]) return "Choose a category first.";
          State.categoryBlacklist.add(category);
          return "";
        },
        removeItemBlacklist(normalizedName) {
          State.itemBlacklist.delete(normalizedName);
        },
        removeCategoryBlacklist(category) {
          State.categoryBlacklist.delete(category);
        },
        serialize() {
          return {
            boardSize: State.boardSize,
            showNames: State.showNames,
            boardData: State.boardData.map((cell) => ({ item: cell.item, marked: cell.marked, id: cell.id })),
            itemBlacklist: Array.from(State.itemBlacklist),
            categoryBlacklist: Array.from(State.categoryBlacklist)
          };
        },
        applySerialized(snapshot) {
          State.boardSize = Number(snapshot.boardSize) || AppConfig.defaultBoardSize;
          State.showNames = snapshot.showNames !== false;
          State.boardData = Array.isArray(snapshot.boardData)
            ? snapshot.boardData.map((cell, index) => ({
                item: String(cell.item),
                marked: Boolean(cell.marked),
                id: String(cell.id || `tile-${index}-${slug(String(cell.item))}`)
              }))
            : [];
          State.itemBlacklist = new Set(snapshot.itemBlacklist || []);
          State.categoryBlacklist = new Set(snapshot.categoryBlacklist || []);
        },
        getMarkedCount() {
          return State.boardData.reduce((count, cell) => count + (cell.marked ? 1 : 0), 0);
        },
        getWinningLines() {
          return [];
        }
      };

      const Renderer = (() => {
        const tileElements = new Map();

        function clearElement(element) {
          element.textContent = "";
        }

        function loadTexture(imgElement, paths, fallbackText) {
          imgElement.src = paths.item;

          imgElement.onerror = () => {
            imgElement.src = paths.block;

            imgElement.onerror = () => {
              imgElement.style.display = "none";
              if (imgElement.parentElement) {
                imgElement.parentElement.textContent = fallbackText;
              }
            };
          };
        }

        function renderImageOrFallback(art, cell) {
          if (Assets.hasFailed(cell.item)) {
            renderFallback(art, cell.item);
            return;
          }

          const item = Assets.itemByName.get(cell.item);
          if (!item) {
            renderFallback(art, cell.item);
            return;
          }

          const texturePaths = Assets.getTexturePaths(item);

          const image = document.createElement("img");
          image.className = "item-image";
          image.alt = cell.item;
          image.loading = "lazy";
          image.decoding = "async";
          art.appendChild(image);
          loadTexture(image, texturePaths, cell.item);
        }

        function renderFallback(container, itemName) {
          clearElement(container);
          const fallback = document.createElement("div");
          fallback.className = "fallback-name";
          fallback.textContent = itemName;
          container.appendChild(fallback);
        }

        function createTile(cell, index) {
          const row = Math.floor(index / State.boardSize);
          const column = index % State.boardSize;
          const tile = document.createElement("button");
          tile.type = "button";
          tile.className = "tile";
          tile.dataset.index = String(index);
          tile.dataset.id = cell.id;
          tile.setAttribute("aria-pressed", String(cell.marked));
          tile.setAttribute("aria-label", `${cell.item}${cell.marked ? ", marked" : ""}`);

          if ((column + 1) % 3 === 0 && column !== State.boardSize - 1) {
            tile.style.setProperty("--right-border", "3px");
            tile.style.setProperty("--right-color", "var(--grid-heavy)");
          }

          if ((row + 1) % 3 === 0 && row !== State.boardSize - 1) {
            tile.style.setProperty("--bottom-border", "3px");
            tile.style.setProperty("--bottom-color", "var(--grid-heavy)");
          }

          const art = document.createElement("div");
          art.className = "item-art";
          renderImageOrFallback(art, cell);
          tile.appendChild(art);

          const name = document.createElement("div");
          name.className = "item-name";
          name.textContent = cell.item;
          tile.appendChild(name);

          const overlay = document.createElement("span");
          overlay.className = "mark-overlay";
          tile.appendChild(overlay);

          const check = document.createElement("span");
          check.className = "mark-check";
          check.textContent = "✓";
          tile.appendChild(check);

          updateTile(tile, cell);
          return tile;
        }

        function updateTile(tile, cell) {
          tile.classList.toggle("marked", cell.marked);
          tile.setAttribute("aria-pressed", String(cell.marked));
          tile.setAttribute("aria-label", `${cell.item}${cell.marked ? ", marked" : ""}`);
        }

        function renderBoard() {
          const fragment = document.createDocumentFragment();
          tileElements.clear();
          clearElement(DOM.board);
          DOM.board.style.setProperty("--size", State.boardSize);
          DOM.board.classList.toggle("hide-names", !State.showNames);

          State.boardData.forEach((cell, index) => {
            const tile = createTile(cell, index);
            tileElements.set(cell.id, tile);
            fragment.appendChild(tile);
          });

          DOM.board.appendChild(fragment);
        }

        function updateTileByIndex(index) {
          const cell = State.boardData[index];
          if (!cell) return;
          const tile = tileElements.get(cell.id);
          if (tile) updateTile(tile, cell);
          renderStatus();
        }

        function renderStatus() {
          DOM.statusText.textContent = `${State.boardSize}x${State.boardSize} board · ${Rules.getMarkedCount()} marked · ${Rules.availableItems().length} available items`;
          DOM.toggleNamesButton.textContent = State.showNames ? "Hide names" : "Show names";
        }

        function renderBlacklist() {
          clearElement(DOM.blacklistList);

          if (State.itemBlacklist.size === 0 && State.categoryBlacklist.size === 0) {
            const empty = document.createElement("div");
            empty.className = "empty";
            empty.textContent = "No blacklisted items";
            DOM.blacklistList.appendChild(empty);
            return;
          }

          Array.from(State.categoryBlacklist).sort().forEach((category) => {
            DOM.blacklistList.appendChild(createChip(Categories[category], () => {
              Rules.removeCategoryBlacklist(category);
              generateBoard();
            }));
          });

          Array.from(State.itemBlacklist).sort().forEach((itemName) => {
            DOM.blacklistList.appendChild(createChip(toTitleCase(itemName), () => {
              Rules.removeItemBlacklist(itemName);
              generateBoard();
            }));
          });
        }

        function createChip(label, onRemove) {
          const chip = document.createElement("span");
          chip.className = "chip";
          chip.textContent = label;

          const remove = document.createElement("button");
          remove.type = "button";
          remove.textContent = "×";
          remove.setAttribute("aria-label", `Remove ${label}`);
          remove.addEventListener("click", onRemove);

          chip.appendChild(remove);
          return chip;
        }

        function renderControls() {
          if (DOM.boardSize.options.length === 0) {
            AppConfig.boardSizes.forEach((size) => {
              const option = document.createElement("option");
              option.value = String(size);
              option.textContent = `${size} × ${size}`;
              DOM.boardSize.appendChild(option);
            });
          }

          if (DOM.categorySelect.options.length === 0) {
            Object.entries(Categories).forEach(([value, label]) => {
              const option = document.createElement("option");
              option.value = value;
              option.textContent = label;
              DOM.categorySelect.appendChild(option);
            });
          }

          DOM.boardSize.value = String(State.boardSize);
        }

        function renderAll() {
          renderControls();
          renderBoard();
          renderBlacklist();
          renderStatus();
        }

        return {
          renderAll,
          renderBoard,
          renderBlacklist,
          renderControls,
          renderStatus,
          updateTileByIndex
        };
      })();

      function toTitleCase(value) {
        return value.replace(/\b\w/g, (letter) => letter.toUpperCase());
      }

      function setMessage(text) {
        DOM.message.textContent = text;
      }

      function generateBoard() {
        const result = Rules.createBoard();
        Renderer.renderBoard();
        Renderer.renderBlacklist();
        Renderer.renderStatus();
        setMessage(result.message);
      }

      function bindEvents() {
        DOM.board.addEventListener("click", (event) => {
          const tile = event.target.closest(".tile");
          if (!tile || !DOM.board.contains(tile)) return;
          const result = Rules.toggleMark(Number(tile.dataset.index));
          if (result) Renderer.updateTileByIndex(result.index);
        });

        DOM.boardSize.addEventListener("change", () => {
          State.boardSize = Number(DOM.boardSize.value);
          generateBoard();
        });

        DOM.generateButton.addEventListener("click", generateBoard);
        DOM.shuffleButton.addEventListener("click", generateBoard);

        DOM.toggleNamesButton.addEventListener("click", () => {
          State.showNames = !State.showNames;
          DOM.board.classList.toggle("hide-names", !State.showNames);
          Renderer.renderStatus();
        });

        DOM.blacklistForm.addEventListener("submit", (event) => {
          event.preventDefault();
          const message = Rules.addItemBlacklist(DOM.blacklistInput.value);
          DOM.blacklistInput.value = "";
          if (message) {
            setMessage(message);
            return;
          }
          generateBoard();
        });

        DOM.categoryForm.addEventListener("submit", (event) => {
          event.preventDefault();
          const message = Rules.addCategoryBlacklist(DOM.categorySelect.value);
          if (message) {
            setMessage(message);
            return;
          }
          generateBoard();
        });
      }

      function init() {
        Renderer.renderControls();
        bindEvents();
        generateBoard();
      }

      init();
    })();
function fitTextToBox(el) {
  if (!el) return;

  let fontSize = 16; // starting size
  el.style.fontSize = fontSize + "px";

  // shrink until it fits
  while (
    (el.scrollHeight > el.clientHeight ||
     el.scrollWidth > el.clientWidth) &&
    fontSize > 6
  ) {
    fontSize -= 1;
    el.style.fontSize = fontSize + "px";
  }
}